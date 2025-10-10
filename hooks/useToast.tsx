"use client";

import { useState, useCallback } from "react";
import Notification, { NotificationType } from "@/components/ui/toast";
import { FieldErrors } from "react-hook-form";

// Define the props for the toast, making message optional
interface ToastProps {
  title: string;
  message?: string;
  type: NotificationType;
  duration?: number;
}

export const useToast = () => {
  const [toast, setToast] = useState<ToastProps | null>(null);

  // useCallback ensures the function reference is stable unless dependencies change
  const showToast = useCallback(({ title, message, type, duration }: ToastProps) => {
    setToast({ title, message, type, duration });
  }, []);

  const hideToast = useCallback(() => {
    setToast(null);
  }, []);

  const showFormErrorToast = (errors: FieldErrors) => {
    const errorKeys = Object.keys(errors);
    if (errorKeys.length === 0) return;

    const firstErrorKey = errorKeys[0];
    const message = errors[firstErrorKey]?.message;

    if (typeof message === "string") {
      showToast({
        title: "Error de Validación",
        message,
        type: "error",
      });
    }
  };

  const ToastComponent = useCallback(() => {
    if (!toast) return null;

    return (
      <div className="fixed top-5 right-5 z-50">
        <Notification
          type={toast.type}
          title={toast.title}
          message={toast.message}
          duration={toast.duration || 2000}
          onClose={hideToast}
        />
      </div>
    );
  }, [toast, hideToast]);

  return { showToast, showFormErrorToast, ToastComponent };
};
