interface ChatMessageProps {
  role: 'user' | 'assistant';
  content: string;
}

export default function ChatMessage({ role, content }: ChatMessageProps) {
  const isAssistant = role === 'assistant';
  return (
    <div className={`flex gap-4 py-6 ${isAssistant ? 'items-start' : 'items-start justify-end'}`}>
      {isAssistant && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-rakuten-purple-muted flex items-center justify-center mt-0.5">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
          </svg>
        </div>
      )}
      <div className={`max-w-[560px] text-sm leading-relaxed ${isAssistant ? 'text-gray-800' : 'bg-white border border-gray-200 rounded-2xl px-4 py-3 text-gray-800 shadow-sm'}`}>
        {isAssistant ? (
          <div>
            {content.split('\n').map((line, i) => (
              // eslint-disable-next-line react/no-array-index-key
              <p key={`line-${i}`} className={line === '' ? 'mt-3' : ''}>{line}</p>
            ))}
          </div>
        ) : content}
      </div>
      {!isAssistant && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center mt-0.5">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        </div>
      )}
    </div>
  );
}
