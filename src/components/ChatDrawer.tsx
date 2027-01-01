import { useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';
import { loadLocalState, saveLocalState } from '../lib/api';

interface ChatMessage {
  id: string;
  sender: 'support' | 'me';
  text: string;
  time: string;
}

const STORAGE_KEY = 'besu_chat_messages_v1';

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'm1',
    sender: 'support',
    text: 'Welcome to ECR! Have a question about launching a campaign or getting paid for clips?',
    time: 'Just now',
  },
];

export function ChatDrawer() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(() =>
    loadLocalState<ChatMessage[]>(STORAGE_KEY, INITIAL_MESSAGES)
  );

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    const now = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
    const next: ChatMessage[] = [
      ...messages,
      { id: `u-${Date.now()}`, sender: 'me', text, time: now },
      {
        id: `s-${Date.now() + 1}`,
        sender: 'support',
        text: 'Thanks for reaching out! Our concierge team received your message and will reply shortly.',
        time: now,
      },
    ];
    setMessages(next);
    saveLocalState(STORAGE_KEY, next);
    setInput('');
  };

  return (
    <div className="fixed right-4 bottom-20 z-50 md:right-6 md:bottom-6">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-full border border-[#D4AF77]/30 bg-[#111114]/90 px-4 py-2.5 text-xs font-semibold text-white shadow-[0_8px_30px_rgba(0,0,0,0.5)] backdrop-blur-xl transition-all hover:scale-105 hover:border-[#D4AF77]/70"
        >
          <MessageCircle className="h-4 w-4 text-[#D4AF77]" />
          Support &amp; Chat
        </button>
      ) : (
        <div className="flex h-[420px] w-[320px] flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#111114] text-white shadow-2xl sm:w-[350px]">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#09090B] px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#111114] p-1.5 border border-white/10">
                <img src="/ecr-logo-white.png" alt="ECR" className="h-full w-full object-contain" />
              </span>
              <div>
                <div className="text-sm font-bold leading-tight">ECR Support</div>
                <div className="text-[11px] text-[#E8CFA4]">● Online</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg p-1 text-white/60 hover:bg-white/10 hover:text-white"
              aria-label="Close chat"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${
                  m.sender === 'me' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed ${
                    m.sender === 'me'
                      ? 'bg-gradient-to-r from-[#E8CFA4] to-[#D4AF77] font-medium text-[#09090B]'
                      : 'bg-white/10 text-white/90'
                  }`}
                >
                  {m.text}
                </div>
                <span className="mt-1 text-[10px] text-white/40">{m.time}</span>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleSend}
            className="flex items-center gap-2 border-t border-white/10 bg-[#09090B] p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Write a message..."
              className="h-9 flex-1 rounded-full border border-white/10 bg-[#16161B] px-3.5 text-xs text-white outline-none focus:border-[#D4AF77]"
            />
            <button
              type="submit"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#E8CFA4] to-[#B88E4F] text-[#09090B] transition-transform hover:scale-105"
              aria-label="Send message"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
