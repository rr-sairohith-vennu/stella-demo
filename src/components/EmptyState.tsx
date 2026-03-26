import { Sparkles } from "lucide-react";

const SUGGESTIONS = [
  "Synthesize my last round of user interviews",
  "Help me write a research plan for checkout",
  "Create a user persona from these notes",
  "What are common UX patterns for loyalty programs?",
];

interface EmptyStateProps {
  onSuggestion: (text: string) => void;
}

export default function EmptyState({ onSuggestion }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full pb-32 px-4">
      <div className="w-12 h-12 rounded-2xl bg-rakuten-purple-muted flex items-center justify-center mb-5">
        <Sparkles className="w-6 h-6 text-rakuten-purple" />
      </div>
      <h1 className="text-xl font-semibold text-gray-900 mb-1">
        Hi, I'm Stella
      </h1>
      <p className="text-sm text-gray-500 mb-8 text-center max-w-sm">
        Your UX research assistant for Rakuten's design team. Ask me anything
        about research, synthesis, or design strategy.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full max-w-lg">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            onClick={() => onSuggestion(s)}
            className="text-left px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-gray-600 hover:border-rakuten-purple hover:text-rakuten-purple hover:bg-rakuten-purple-muted transition-all"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
