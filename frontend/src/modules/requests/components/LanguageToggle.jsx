"use client";

import { useTranslation } from "react-i18next";

export default function LanguageToggle() {
  const { i18n } = useTranslation();

  const next = i18n.language === "es" ? "en" : "es";

  return (
    <button
      type="button"
      onClick={() => i18n.changeLanguage(next)}
      style={{
        borderRadius: 999,
        padding: "8px 12px",
        border: "1px solid rgba(255,255,255,0.12)",
        background: "rgba(18,18,26,0.55)",
        color: "rgba(234,234,242,0.92)",
        cursor: "pointer",
      }}
      aria-label="Change language"
      title="Change language"
    >
      {i18n.language === "es" ? "EN" : "ES"}
    </button>
  );
}