"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowDownToLine, ArrowUpRight, Menu, X } from "lucide-react";
import type { NavigationItem } from "@/config/navigation.config";

export function MobileMenu({ items }: { items: readonly NavigationItem[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 48rem)");
    const syncLayout = () => {
      if (desktop.matches) dialog.current?.close();
    };
    desktop.addEventListener("change", syncLayout);
    return () => desktop.removeEventListener("change", syncLayout);
  }, []);

  const close = () => dialog.current?.close();

  return (
    <div className="mobile-nav">
      <button
        type="button"
        className="menu-button"
        aria-haspopup="dialog"
        aria-controls="mobile-navigation"
        aria-expanded={open}
        onClick={() => {
          if (!dialog.current) return;
          dialog.current.showModal();
          setOpen(true);
        }}
      >
        Menu <Menu size={20} aria-hidden />
      </button>
      <dialog
        ref={dialog}
        className="mobile-dialog"
        id="mobile-navigation"
        aria-labelledby="mobile-menu-title"
        onClose={() => setOpen(false)}
      >
        <div className="mobile-dialog-inner shell">
          <div className="mobile-dialog-header">
            <h2 id="mobile-menu-title" className="eyebrow">
              Navigation
            </h2>
            <button
              type="button"
              className="menu-button"
              onClick={close}
              autoFocus
            >
              Close <X size={20} aria-hidden />
            </button>
          </div>
          <nav aria-label="Main navigation">
            {items.map((item) =>
              item.download ? (
                <a key={item.label} href={item.href} onClick={close} download>
                  {item.label} <ArrowDownToLine size={22} aria-hidden />
                </a>
              ) : (
                <Link key={item.label} href={item.href} onClick={close}>
                  {item.label} <ArrowUpRight size={22} aria-hidden />
                </Link>
              ),
            )}
          </nav>
        </div>
      </dialog>
    </div>
  );
}
