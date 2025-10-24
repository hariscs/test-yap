"use client";

import { useState } from "react";

export function useEmailCopy() {
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("Email copied");

  const copyEmail = async (email: string) => {
    console.log("copyEmail called with:", email);

    if (!email) {
      console.error("No email provided");
      return;
    }

    try {
      // Try modern clipboard API
      if (navigator.clipboard && navigator.clipboard.writeText) {
        console.log("Using clipboard API");
        await navigator.clipboard.writeText(email);
        console.log("Email copied successfully, showing toast");
        setToastMessage("Email copied!");
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
      } else {
        console.log("Using fallback method");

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
      console.error("Failed to copy email:", err);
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
