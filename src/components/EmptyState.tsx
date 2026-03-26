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
      <div className="w-12 h-12 rounded-2xl bg-rakuten-purple-muted flex items-center justify-center mb-5">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      </div>
      <h1 className="text-xl font-semibold text-gray-900 mb-1">Hi, I&apos;m Stella</h1>
      <p className="text-sm text-gray-500 mb-8 text-center max-w-sm">Your UX research assistant for Rakuten&apos;s design team.</p>
      <div className="grid grid-cols-1 gap-2 w-full max-w-lg">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => onSuggestion(s)}
            className="text-left px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-gray-600 hover:border-rakuten-purple transition-all"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
