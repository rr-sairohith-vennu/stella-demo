import { PURPLE, PURPLE_MUTED } from '../colors';

const SUGGESTIONS = [
  'Synthesize my last round of user interviews',
  'Help me write a research plan for checkout',
  'Create a user persona from these notes',
  'What are common UX patterns for loyalty programs?',
];

interface EmptyStateProps {
  onSuggestion: (text: string) => void;
}

export default function EmptyState({ onSuggestion }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full pb-32 px-4">
      <div style={{ backgroundColor: PURPLE_MUTED }} className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={PURPLE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      </div>
      <h1 className="text-xl font-semibold text-gray-900 mb-1">Hi, I&apos;m Stella</h1>
      <p className="text-sm text-gray-500 mb-8 text-center max-w-sm">
        Your UX research assistant for Rakuten&apos;s design team.
        Ask me anything about research, synthesis, or design strategy.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full max-w-lg">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => onSuggestion(s)}
            className="text-left px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-gray-600 transition-all"
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.borderColor = PURPLE;
              el.style.color = PURPLE;
              el.style.backgroundColor = PURPLE_MUTED;
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.borderColor = '#e5e7eb';
              el.style.color = '#4b5563';
              el.style.backgroundColor = '#ffffff';
            }}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
