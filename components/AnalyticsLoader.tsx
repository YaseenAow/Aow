"use client";
import { useEffect } from "react";

export default function AnalyticsLoader() {
  useEffect(() => {
    function loadGtag(ids: string[]) {
      if (typeof window.gtag === "function") return; // Already loaded
      const script = document.createElement('script');
      script.async = true;
      script.src = 'https://www.googletagmanager.com/gtag/js?id=' + ids[0];
      script.onload = () => {
        window.dataLayer = window.dataLayer || [];
        function gtag(...args: unknown[]) { window.dataLayer.push(arguments); }
        window.gtag = gtag;
        window.gtag('js', new Date());
        ids.forEach((id) => window.gtag('config', id));
      };
      document.head.appendChild(script);
    }
    loadGtag(['G-43RQ816FH1']);
  }, []);
  return null;
} 