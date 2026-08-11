"use client";
import { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { copyByLocale, type Locale } from "@/lib/site-content";
export function FloatingAssistant({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const copy = copyByLocale[locale];
  return (
    <div
      style={{ position: "fixed", insetInlineEnd: 20, bottom: 88, zIndex: 48 }}
    >
      {open && (
        <div
          className="content-card"
          style={{
            width: "min(330px,calc(100vw - 40px))",
            marginBottom: 10,
            boxShadow: "var(--shadow)",
          }}
        >
          <button
            className="menu-button"
            type="button"
            onClick={() => setOpen(false)}
            aria-label={copy.a11y.closeAssistant}
            style={{ float: "inline-end" }}
          >
            <X size={18} />
          </button>
          <h3>{copy.assistant.title}</h3>
          <p className="muted" style={{ fontSize: 13 }}>
            {copy.assistant.description}
          </p>
          <p className="muted" style={{ fontSize: 12 }}>
            {copy.assistant.disabled}
          </p>
        </div>
      )}
      <button
        className="btn btn-primary"
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <MessageCircle size={18} />
        {copy.assistant.button}
      </button>
    </div>
  );
}
