import React, { useState, useEffect, useRef } from 'react';
import { PURPLE, PURPLE_MUTED } from '../colors';
import Sidebar from '~/components/Sidebar';
import ChatMessage from '~/components/ChatMessage';
import ChatInput from '~/components/ChatInput';
import EmptyState from '~/components/EmptyState';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const appendToAssistant = (id: string, text: string) => {
    setMessages((prev) => prev.map(
      (m) => (m.id === id ? { ...m, content: m.content + text } : m),
    ));
  };

  const setAssistantError = (id: string) => {
    setMessages((prev) => prev.map(
      (m) => (m.id === id ? { ...m, content: 'Error: Could not connect to AI.' } : m),
    ));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { id: Date.now().toString(), role: 'user', content: input };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput('');
    setIsLoading(true);

    const assistantId = `${Date.now() + 1}`;
    setMessages((prev) => [...prev, { id: assistantId, role: 'assistant', content: '' }]);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      const responseBody = res.body;
      if (!responseBody) { setIsLoading(false); return; }

      const reader = responseBody.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      let streaming = true;
      const processChunk = async () => {
        if (!streaming) return;
        const { done, value } = await reader.read();
        if (done) { streaming = false; return; }

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() ?? '';

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6);
            if (data === '[DONE]') { streaming = false; break; }
            try {
              const parsed = JSON.parse(data);
              const text = parsed.choices?.[0]?.delta?.content ?? '';
              if (text) appendToAssistant(assistantId, text);
            } catch { /* ignore */ }
          }
        }

        await processChunk();
      };

      await processChunk();
    } catch {
      setAssistantError(assistantId);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-[#FAFAFB] overflow-hidden">
      <Sidebar onNewChat={() => { setMessages([]); setInput(''); }} />
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-[680px] mx-auto w-full px-4">
            {messages.length === 0 ? (
              <div className="h-full min-h-[calc(100vh-140px)] flex flex-col justify-center">
                <EmptyState onSuggestion={setInput} />
              </div>
            ) : (
              <div className="py-8 divide-y divide-gray-100">
                {messages.map((m) => <ChatMessage key={m.id} role={m.role} content={m.content} />)}
                {isLoading && (
                  <div className="flex gap-4 py-6">
                    <div style={{ backgroundColor: PURPLE_MUTED }} className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center">
                      <span className="flex gap-0.5">
                        {[0, 1, 2].map((i) => (
                          <span
                            key={i}
                            style={{ backgroundColor: PURPLE, animationDelay: `${i * 0.15}s` }}
                            className="w-1.5 h-1.5 rounded-full animate-bounce"
                          />
                        ))}
                      </span>
                    </div>
                  </div>
                )}
                <div ref={bottomRef} />
              </div>
            )}
          </div>
        </div>
        <div className="flex-shrink-0">
          <div className="max-w-[680px] mx-auto w-full">
            <ChatInput
              input={input}
              onInputChange={(v) => setInput(v)}
              onSubmit={handleSubmit}
              isLoading={isLoading}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
