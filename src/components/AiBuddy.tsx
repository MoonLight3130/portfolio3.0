import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { MessageCircle, X, Send, Trash2 } from 'lucide-react';
import { getBuddyReply } from '../lib/buddy';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
}

const SUGGESTION_CHIPS = [
  'Who is Haran Santhosh?',
  'What is PromptLogix?',
  'What services does PromptLogix offer?',
  'What technologies does Haran know?',
  'Tell me about his projects',
  'How can I contact Haran?',
];

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  sender: 'bot',
  text: "Hey! I'm Haran AI, Haran Santhosh's personal AI assistant. 👋 Ask me anything about Haran's projects, technical skills, education, experience, achievements, or PromptLogix!"
};

export const AiBuddy: React.FC = () => {

  const [open, setOpen] = useState(false);

  // Session-based conversation memory
  const [messages, setMessages] = useState<ChatMessage[]>([
    INITIAL_MESSAGE
  ]);

  const [input, setInput] = useState('');

  const [typing, setTyping] = useState(false);

  const [reducedMotion, setReducedMotion] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);

  const inputRef = useRef<HTMLInputElement>(null);

  // Reduced motion accessibility
  useEffect(() => {

    const mq = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );

    setReducedMotion(mq.matches);

    const onChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
    };

    mq.addEventListener('change', onChange);

    return () => mq.removeEventListener('change', onChange);

  }, []);

  // Keyboard controls
  useEffect(() => {

    if (!open) return;

    inputRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {

      if (e.key === 'Escape') {
        setOpen(false);
      }

    };

    window.addEventListener('keydown', handleKey);

    return () => {
      window.removeEventListener('keydown', handleKey);
    };

  }, [open]);

  // Automatically scroll to latest message
  useEffect(() => {

    if (scrollRef.current) {

      scrollRef.current.scrollTop =
        scrollRef.current.scrollHeight;

    }

  }, [messages, typing, open]);

  // Clear conversation
  const clearChat = () => {

    if (typing) return;

    setMessages([INITIAL_MESSAGE]);

    setInput('');

  };

  // Main Gemini conversation function
  const sendQuestion = async (questionText: string) => {

    const trimmed = questionText.trim();

    if (!trimmed || typing) return;

    if (trimmed.length > 500) return;

    // Create user message
    const userMsg: ChatMessage = {

      id: `u-${Date.now()}`,

      sender: 'user',

      text: trimmed,

    };

    // Keep current conversation history
    const updatedMessages = [
      ...messages,
      userMsg
    ];

    setMessages(updatedMessages);

    setInput('');

    setTyping(true);

    try {

      // Send conversation history to Gemini backend
      const response = await fetch('/api/chat', {

        method: 'POST',

        headers: {
          'Content-Type': 'application/json',
        },

        body: JSON.stringify({

          messages: updatedMessages

            // Remove initial welcome message
            .filter(message => message.id !== 'welcome')

            // Convert to Gemini conversation format
            .map(message => ({

              role:
                message.sender === 'user'
                  ? 'user'
                  : 'model',

              text: message.text,

            })),

        }),

      });

      if (!response.ok) {

        throw new Error(
          `Gemini API error: ${response.status}`
        );

      }

      const data = await response.json();

      if (!data?.reply || typeof data.reply !== 'string') {

        throw new Error('Invalid Gemini response');

      }

      // Display Gemini response
      const botMsg: ChatMessage = {

        id: `b-${Date.now()}`,

        sender: 'bot',

        text: data.reply,

      };

      setMessages(prev => [
        ...prev,
        botMsg
      ]);

    } catch (error) {

      console.error('Haran AI Error:', error);

      // Local fallback if Gemini is unavailable
      let fallbackReply = '';

      try {

        await new Promise(resolve =>
          setTimeout(
            resolve,
            reducedMotion ? 0 : 400
          )
        );

        fallbackReply = getBuddyReply(trimmed);

      } catch {

        fallbackReply =
          "I'm Haran AI. Sorry, I'm temporarily unable to connect to my AI service. Please try again shortly.";

      }

      const botMsg: ChatMessage = {

        id: `b-${Date.now()}`,

        sender: 'bot',

        text: fallbackReply,

      };

      setMessages(prev => [
        ...prev,
        botMsg
      ]);

    } finally {

      setTyping(false);

    }

  };

  return createPortal(

    <>

      {/* Animation */}
      <style>{`

        @keyframes buddyRingSpin {

          from {
            transform: rotate(0deg);
          }

          to {
            transform: rotate(360deg);
          }

        }

      `}</style>


      {/* Floating Button */}

      <div className="fixed bottom-6 right-6 z-[900] w-12 h-12 flex items-center justify-center">

        {!open && (

          <svg

            aria-hidden="true"

            viewBox="0 0 104 104"

            className="pointer-events-none absolute w-[96px] h-[96px]"

            style={{

              animation: reducedMotion
                ? 'none'
                : 'buddyRingSpin 14s linear infinite',

            }}

          >

            <defs>

              <path

                id="buddy-ring-path"

                d="M 52, 52 m -34, 0 a 34,34 0 1,1 68,0 a 34,34 0 1,1 -68,0"

              />

            </defs>

            <text

              fill="#F5F2ED"

              fillOpacity="0.85"

              fontSize="11"

              fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"

              letterSpacing="0.18em"

            >

              <textPath

                href="#buddy-ring-path"

                startOffset="0%"

              >

                ASK HERE <tspan fill="#E03A4E">•</tspan> ASK HERE <tspan fill="#E03A4E">•</tspan>{' '}

              </textPath>

            </text>

          </svg>

        )}

        <button

          type="button"

          onClick={() => setOpen(o => !o)}

          aria-label="Ask Haran AI"

          aria-expanded={open}

          className="relative w-12 h-12 rounded-full bg-[#8B0D1A] hover:bg-[#A8111F] text-[#F5F2ED] flex items-center justify-center shadow-[0_0_24px_rgba(139,13,26,0.65)] transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E] cursor-pointer"

        >

          {open

            ? <X className="w-5 h-5" />

            : <MessageCircle className="w-5 h-5" />

          }

        </button>

      </div>


      {/* Chat Panel */}

      {open && (

        <div

          role="dialog"

          aria-label="Haran AI Assistant"

          aria-modal="false"

          onWheel={e => e.stopPropagation()}

          className="fixed bottom-20 right-3 sm:right-5 z-[900] w-[calc(100vw-24px)] sm:w-[360px] max-h-[70dvh] rounded-2xl bg-[#101010] border border-[#F5F2ED]/10 shadow-[0_24px_60px_rgba(0,0,0,0.85)] flex flex-col overflow-hidden"

        >

          {/* Header */}

          <div className="px-4 py-3 border-b border-[#F5F2ED]/10 flex items-center justify-between bg-[#141414]">

            <div className="flex items-center gap-2.5">

              <span className="w-2 h-2 rounded-full bg-[#E03A4E]" />

              <div>

                <h3 className="font-mono text-xs uppercase tracking-widest text-[#F5F2ED] font-semibold">

                  Haran AI

                </h3>

                <span className="font-mono text-[10px] text-[#F5F2ED]/50 uppercase tracking-wider">

                  Gemini AI · Session Memory

                </span>

              </div>

            </div>

            <div className="flex items-center gap-1.5">

              {/* Clear Chat */}

              <button

                type="button"

                onClick={clearChat}

                disabled={typing}

                aria-label="Clear conversation"

                className="px-2 py-1 rounded text-[10px] font-mono uppercase tracking-wider text-[#F5F2ED]/60 hover:text-[#F5F2ED] disabled:opacity-40 flex items-center gap-1 cursor-pointer"

              >

                <Trash2 className="w-3 h-3" />

                Clear

              </button>

              {/* Close */}

              <button

                type="button"

                onClick={() => setOpen(false)}

                aria-label="Close Haran AI"

                className="w-7 h-7 rounded-full flex items-center justify-center text-[#F5F2ED]/70 hover:text-[#F5F2ED] hover:bg-[#F5F2ED]/10 cursor-pointer"

              >

                <X className="w-4 h-4" />

              </button>

            </div>

          </div>


          {/* Messages */}

          <div

            ref={scrollRef}

            aria-live="polite"

            className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[200px]"

          >

            {messages.map(msg => (

              <div

                key={msg.id}

                className={`flex ${

                  msg.sender === 'user'

                    ? 'justify-end'

                    : 'justify-start'

                }`}

              >

                <div

                  className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed break-words whitespace-pre-wrap ${

                    msg.sender === 'user'

                      ? 'bg-[#8B0D1A] text-[#F5F2ED]'

                      : 'bg-[#1A1A1A] text-[#F5F2ED]/90 border border-[#F5F2ED]/10'

                  }`}

                >

                  {msg.text}

                </div>

              </div>

            ))}


            {/* Typing Animation */}

            {typing && (

              <div className="flex justify-start">

                <div className="bg-[#1A1A1A] border border-[#F5F2ED]/10 rounded-xl px-4 py-2.5 flex items-center gap-1">

                  <span className="w-1.5 h-1.5 rounded-full bg-[#F5F2ED]/60 animate-bounce" />

                  <span className="w-1.5 h-1.5 rounded-full bg-[#F5F2ED]/60 animate-bounce [animation-delay:150ms]" />

                  <span className="w-1.5 h-1.5 rounded-full bg-[#F5F2ED]/60 animate-bounce [animation-delay:300ms]" />

                </div>

              </div>

            )}

          </div>


          {/* Suggestion Chips */}

          <div className="px-3 py-2 border-t border-[#F5F2ED]/10 flex flex-nowrap sm:flex-wrap overflow-x-auto gap-1.5">

            {SUGGESTION_CHIPS.map(chip => (

              <button

                key={chip}

                type="button"

                disabled={typing}

                onClick={() => sendQuestion(chip)}

                className="shrink-0 font-mono text-[10px] px-2.5 py-1 rounded-full border border-[#F5F2ED]/15 text-[#F5F2ED]/80 hover:border-[#8B0D1A] hover:text-[#F5F2ED] disabled:opacity-40 transition-colors cursor-pointer"

              >

                {chip}

              </button>

            ))}

          </div>


          {/* Input */}

          <form

            onSubmit={e => {

              e.preventDefault();

              sendQuestion(input);

            }}

            className="p-3 border-t border-[#F5F2ED]/10 flex items-center gap-2 bg-[#141414]"

          >

            <input

              ref={inputRef}

              type="text"

              value={input}

              onChange={e => setInput(e.target.value)}

              placeholder="Ask Haran AI anything..."

              maxLength={500}

              disabled={typing}

              className="flex-1 min-w-0 rounded-lg bg-[#0B0B0B] border border-[#F5F2ED]/10 px-3 py-2 text-base sm:text-xs text-[#F5F2ED] placeholder:text-[#F5F2ED]/35 focus:outline-none focus:border-[#8B0D1A] disabled:opacity-50"

            />

            <button

              type="submit"

              disabled={!input.trim() || typing}

              aria-label="Send question"

              className="px-3 py-2 rounded-lg bg-[#8B0D1A] hover:bg-[#A8111F] disabled:opacity-40 text-[#F5F2ED] font-mono text-[11px] uppercase tracking-wider flex items-center gap-1 cursor-pointer"

            >

              SEND

              <Send className="w-3 h-3" />

            </button>

          </form>

        </div>

      )}

    </>,

    document.body

  );

};