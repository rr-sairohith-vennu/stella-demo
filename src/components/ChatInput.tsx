"use client";

import { useRef, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import clsx from "clsx";

interface ChatInputProps {
  input: string;
  onInputChange: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
}

export default function ChatInput({
  input,
  onInputChange,
  onSubmit,
  isLoading,
}: ChatInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = Math.min(ta.scrollHeight, 200) + "px";
  }, [input]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (input.trim() && !isLoading) {
        onSubmit(e as unknown as React.FormEvent);
      }
    }
  };

  const canSubmit = input.trim().length > 0 && !isLoading;

  return (
    <div className="w-full px-4 pb-6 pt-2">
      <form
        onSubmit={onSubmit}
        className="relative flex items-end gap-2 bg-white border border-gray-200 rounded-2xl shadow-sm px-4 py-3 focus-within:border-rakuten-purple focus-within:ring-1 focus-within:ring-rakuten-purple transition-all"
      >
        <textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => onInputChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask Stella anything about your research…"
          rows={1}
          className="flex-1 resize-none bg-transparent text-sm text-gray-900 placeholder-gray-400 focus:outline-none leading-relaxed max-h-48 overflow-y-auto"
        />
        <button
          type="submit"
          disabled={!canSubmit}
          className={clsx(
            "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all",
            canSubmit
              ? "bg-rakuten-purple hover:bg-rakuten-purple-dark text-white"
              : "bg-gray-100 text-gray-300 cursor-not-allowed"
          )}
          aria-label="Send message"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      </form>
      <p className="text-center text-xs text-gray-400 mt-2">
        Stella may make mistakes. Verify important research insights.
      </p>
    </div>
  );
}
