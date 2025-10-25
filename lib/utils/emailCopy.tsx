"use client";

import { useState } from "react";

export function useEmailCopy() {
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("Email copied");

  const copyEmail = async (email: string) => {
    if (!email) {
      return;
    }

    try {
      // Try modern clipboard API
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
        setToastMessage("Email copied!");
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
      } else {

        // Fallback for older browsers
        const textArea = document.createElement("textarea");
        textArea.value = email;
        textArea.style.position = "fixed";
        textArea.style.left = "-999999px";
        textArea.style.top = "-999999px";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();

        try {
          const successful = document.execCommand('copy');
          if (successful) {
            setToastMessage("Email copied!");
            setShowToast(true);
            setTimeout(() => setShowToast(false), 3000);
          } else {
            throw new Error('Copy command failed');
          }
        } finally {
          document.body.removeChild(textArea);
        }
      }
    } catch (err) {
      setToastMessage("Failed to copy email");
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }
  };

  return {
    copyEmail,
    showToast,
    toastMessage
  };
}
