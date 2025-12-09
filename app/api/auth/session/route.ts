/**
 * Session Cookie API Endpoint
 * POST /api/auth/session
 *
 * Creates a session cookie from Firebase ID token for cross-subdomain authentication.
 * The cookie is set with domain=.yappdf.ai so it's shared across all subdomains.
 *
 * Security:
 * - Session data is signed with HMAC-SHA256 to prevent tampering
 * - Uses SESSION_SECRET env var (falls back to CLAUDE_API_KEY if not set)
 * - HTTP-only cookie prevents XSS attacks
 */

import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'edge';

// Session cookie expires in 14 days
const SESSION_EXPIRES_IN = 60 * 60 * 24 * 14; // 14 days in seconds

// Get signing secret
function getSecret(): string {
  return process.env.SESSION_SECRET || process.env.CLAUDE_API_KEY || 'fallback-secret-key';
}

// Create HMAC signature using Web Crypto API (Edge compatible)
async function createSignature(data: string, secret: string): Promise<string> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(data));
  return btoa(String.fromCharCode(...new Uint8Array(signature)));
}

// Verify HMAC signature
async function verifySignature(data: string, signature: string, secret: string): Promise<boolean> {
  const expectedSignature = await createSignature(data, secret);
  return signature === expectedSignature;
}

export async function POST(request: NextRequest) {
  try {
    const { idToken, action } = await request.json();

    // Determine cookie domain
    // For production: .yappdf.ai (shared across all subdomains)
    // For local testing: .yappdf.local (requires /etc/hosts entry)
    // Note: localhost doesn't support subdomain cookies - use .local domain for testing
    const host = request.headers.get('host') || '';
    let cookieDomain: string | undefined;
    if (host.includes('yappdf.ai')) {
      cookieDomain = '.yappdf.ai';
    } else if (host.includes('yappdf.local')) {
      cookieDomain = '.yappdf.local';
    }

    if (action === 'logout') {
      const response = NextResponse.json({ success: true });
      response.cookies.set('__session', '', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        domain: cookieDomain,
        path: '/',
        maxAge: 0,
      });
      return response;
    }

    if (!idToken) {
      return NextResponse.json({ error: 'ID token is required' }, { status: 400 });
    }

    // Verify the ID token with Firebase Auth REST API
    const firebaseApiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
    if (!firebaseApiKey) {
      return NextResponse.json({ error: 'Firebase API key not configured' }, { status: 500 });
    }

    const verifyResponse = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${firebaseApiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      }
    );

    if (!verifyResponse.ok) {
      return NextResponse.json({ error: 'Invalid ID token' }, { status: 401 });
    }

    const userData = await verifyResponse.json();
    const user = userData.users?.[0];

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 401 });
    }

    // Create session data
    const sessionData = {
      uid: user.localId,
      email: user.email,
      displayName: user.displayName,
      photoURL: user.photoUrl,
      createdAt: Date.now(),
      expiresAt: Date.now() + SESSION_EXPIRES_IN * 1000,
    };

    // Sign the session data
    const dataString = JSON.stringify(sessionData);
    const signature = await createSignature(dataString, getSecret());
    const sessionToken = btoa(JSON.stringify({ data: dataString, sig: signature }));

    const response = NextResponse.json({
      success: true,
      user: {
        uid: user.localId,
        email: user.email,
        displayName: user.displayName,
        photoURL: user.photoUrl,
      },
    });

    response.cookies.set('__session', sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      domain: cookieDomain,
      path: '/',
      maxAge: SESSION_EXPIRES_IN,
    });

    return response;
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to create session' }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const sessionCookie = request.cookies.get('__session')?.value;

    if (!sessionCookie) {
      return NextResponse.json({ authenticated: false, user: null });
    }

    try {
      const { data, sig } = JSON.parse(atob(sessionCookie));

      // Verify signature
      const isValid = await verifySignature(data, sig, getSecret());
      if (!isValid) {
        return NextResponse.json({ authenticated: false, user: null, error: 'Invalid signature' });
      }

      const sessionData = JSON.parse(data);

      // Check expiration
      if (Date.now() > sessionData.expiresAt) {
        return NextResponse.json({ authenticated: false, user: null, expired: true });
      }

      return NextResponse.json({
        authenticated: true,
        user: {
          uid: sessionData.uid,
          email: sessionData.email,
          displayName: sessionData.displayName,
          photoURL: sessionData.photoURL,
        },
      });
    } catch {
      return NextResponse.json({ authenticated: false, user: null });
    }
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to check session' }, { status: 500 });
  }
}
