"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export interface Suggestion {
  key: string;
  title: string;
  label: string;
  href: string;
}

/** A labelled search field with a keyboard-friendly list of suggestions (ARIA combobox). */
export function SearchBox({ label, value, onChange, onSubmit, getSuggestions, onNavigate, inline }: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  onSubmit?: (value: string) => void;
  getSuggestions: (query: string) => Suggestion[];
  onNavigate?: () => void;
  /** Keeps the list in the page flow instead of floating over what follows. */
  inline?: boolean;
}) {
  const id = useId();
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const suggestions = value.trim() ? getSuggestions(value) : [];
  const expanded = open && suggestions.length > 0;

  const change = (next: string) => {
    onChange(next);
    setOpen(true);
    setActive(-1);
  };
  const go = (suggestion: Suggestion) => {
    setOpen(false);
    onNavigate?.();
    router.push(suggestion.href);
  };

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.nativeEvent.isComposing) return;
    if ((event.key === "ArrowDown" || event.key === "ArrowUp") && suggestions.length) {
      event.preventDefault();
      setOpen(true);
      const step = event.key === "ArrowDown" ? 1 : -1;
      // -1 is the text field itself, so the arrows cycle through it too.
      setActive((i) => ((i + 1 + step + suggestions.length + 1) % (suggestions.length + 1)) - 1);
    } else if (event.key === "Enter") {
      event.preventDefault();
      const chosen = expanded ? suggestions[active] : undefined;
      if (chosen) go(chosen);
      else {
        setOpen(false);
        onSubmit?.(value);
      }
    } else if (event.key === "Escape") {
      if (expanded) {
        event.preventDefault();
        setOpen(false);
        setActive(-1);
      } else if (value) change("");
    }
  }

  return (
    <div className="relative" onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-bold">{label}</label>
      <div className="relative">
        <Search aria-hidden className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input ref={input} id={id} role="combobox" aria-autocomplete="list" aria-expanded={expanded} aria-controls={`${id}-list`}
          aria-activedescendant={expanded && active >= 0 ? `${id}-${active}` : undefined} autoComplete="off" enterKeyHint="search"
          className="pr-12 pl-10" value={value} onChange={(e) => change(e.target.value)} onKeyDown={onKeyDown} onFocus={() => setOpen(true)} />
        {value && (
          <button type="button" aria-label="Clear search" onClick={() => { change(""); input.current?.focus(); }} className="absolute top-1/2 right-1.5 grid size-9 -translate-y-1/2 place-items-center rounded-pill hover:bg-accent">
            <X aria-hidden className="size-4" />
          </button>
        )}
      </div>
      <ul id={`${id}-list`} role="listbox" aria-label="Suggestions" hidden={!expanded}
        className={cn("mt-1 overflow-hidden rounded-control border bg-popover text-popover-foreground shadow-lift", !inline && "absolute inset-x-0 z-30")}>
        {suggestions.map((s, i) => (
          <li key={s.key} role="presentation">
            {/* The option is the link itself; focus stays in the field. */}
            <Link id={`${id}-${i}`} role="option" aria-selected={i === active} href={s.href} tabIndex={-1} onMouseDown={(e) => e.preventDefault()} onClick={() => { setOpen(false); onNavigate?.(); }}
              className={cn("flex items-baseline justify-between gap-3 px-3.5 py-2.5 hover:bg-accent", i === active && "bg-accent underline underline-offset-4")}>
              <span className="min-w-0 break-words">{s.title}</span>
              <span className="shrink-0 text-xs text-muted-foreground">{s.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
