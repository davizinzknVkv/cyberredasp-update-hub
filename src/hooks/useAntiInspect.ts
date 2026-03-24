import { useEffect, useRef } from "react";
import { logger } from "@/lib/logger";

interface UseAntiInspectOptions {
  ra?: string;
  studentName?: string;
}

export const useAntiInspect = (options: UseAntiInspectOptions = {}) => {
  const optionsRef = useRef(options);
  
  useEffect(() => {
    optionsRef.current = options;
  }, [options]);

  useEffect(() => {
    const logAttempt = (method: string) => {
      logger.logInspectAttempt(
        optionsRef.current.ra,
        optionsRef.current.studentName,
        method
      );
    };

    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      logAttempt("context_menu");
      return false;
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "F12") {
        e.preventDefault();
        logAttempt("F12");
        return false;
      }
      
      if (e.ctrlKey && e.shiftKey && (e.key === "I" || e.key === "i")) {
        e.preventDefault();
        logAttempt("Ctrl+Shift+I");
        return false;
      }
      
      if (e.ctrlKey && e.shiftKey && (e.key === "J" || e.key === "j")) {
        e.preventDefault();
        logAttempt("Ctrl+Shift+J");
        return false;
      }
      
      if (e.ctrlKey && e.shiftKey && (e.key === "C" || e.key === "c")) {
        e.preventDefault();
        logAttempt("Ctrl+Shift+C");
        return false;
      }
      
      if (e.ctrlKey && (e.key === "u" || e.key === "U")) {
        e.preventDefault();
        logAttempt("Ctrl+U");
        return false;
      }
      
      if (e.ctrlKey && (e.key === "s" || e.key === "S")) {
        e.preventDefault();
        logAttempt("Ctrl+S");
        return false;
      }
    };

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);
};