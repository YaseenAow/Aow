import React, { useEffect, useRef } from "react";
import Image from "next/image";

interface ConfirmationModalProps {
  open: boolean;
  onClose: () => void;
  headline?: string;
  body?: string;
  buttonText?: string;
}

export default function ConfirmationModal({
  open,
  onClose,
  headline = "THANK YOU!",
  body = "Your form has been successfully submitted. We will get back to you shortly.",
  buttonText = "OK",
}: ConfirmationModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (open) {
      // Trap focus
      const previouslyFocused = document.activeElement as HTMLElement;
      modalRef.current?.focus();
      return () => {
        previouslyFocused?.focus();
      };
    }
  }, [open]);
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
      aria-modal="true"
      role="dialog"
      tabIndex={-1}
      onClick={onClose}
    >
      <div
        ref={modalRef}
        className="relative bg-white rounded-2xl shadow-xl w-[90vw] max-w-[400px] px-6 py-8 flex flex-col items-center outline-none"
        tabIndex={0}
        onClick={e => e.stopPropagation()}
      >
        <div className="absolute -top-7 left-1/2 transform -translate-x-1/2">
          <Image
            src="/images/about/check.png"
            alt="Success check mark"
            width={56}
            height={56}
            className="w-14 h-14"
          />
        </div>
        <h2 className="text-center font-bold text-[20px] mb-2 text-[#000000] mt-8">{headline}</h2>
        <p className="text-center text-[16px] text-[#000000] font-inter leading-relaxed mb-10">{body}</p>
        <button
          className="h-10 rounded-full bg-[#084C6B] text-white uppercase font-semibold tracking-wide text-[15px] transition-colors focus:outline-none focus:ring-2 focus:ring-teal-600 focus:ring-offset-2 hover:bg-teal-700 active:bg-teal-900 px-20 mx-auto block mt-2"
          onClick={onClose}
          autoFocus
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
} 