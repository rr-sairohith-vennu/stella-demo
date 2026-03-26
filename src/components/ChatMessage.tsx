import clsx from "clsx";
import { Sparkles, User } from "lucide-react";

interface ChatMessageProps {
  role: "user" | "assistant";
  content: string;
}

export default function ChatMessage({ role, content }: ChatMessageProps) {
  const isAssistant = role === "assistant";

  return (
    <div className={clsx("flex gap-4 py-6", isAssistant ? "items-start" : "items-start justify-end")}>
      {isAssistant && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-rakuten-purple-muted flex items-center justify-center mt-0.5">
          <Sparkles className="w-4 h-4 text-rakuten-purple" />
        </div>
      )}

      <div
        className={clsx(
          "max-w-[560px] text-sm leading-relaxed",
          isAssistant
            ? "text-gray-800"
            : "bg-white border border-gray-200 rounded-2xl rounded-tr-sm px-4 py-3 text-gray-800 shadow-sm"
        )}
      >
        {isAssistant ? (
          <div className="prose prose-sm max-w-none prose-p:my-2 prose-ul:my-2 prose-li:my-0">
            {content.split("\n").map((line, i) => (
              <p key={i} className={line === "" ? "mt-3" : ""}>
                {line}
              </p>
            ))}
          </div>
        ) : (
          content
        )}
      </div>

      {!isAssistant && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center mt-0.5">
          <User className="w-4 h-4 text-gray-500" />
        </div>
      )}
    </div>
  );
}
