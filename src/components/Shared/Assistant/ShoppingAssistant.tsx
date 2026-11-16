"use client";

import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react";
import { Loader2, MessageCircle, RotateCcw, Send, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/Shared/UI/ProductCard";
import { TProductProps } from "@/types/product.type";
import { cn } from "@/lib/utils";

type TChatMessage = {
  role: "user" | "assistant";
  content: string;
  products?: TProductProps[];
};

// Same-origin path; next.config.ts rewrites it to the backend.
const CHAT_URL = "/api/v1/assistant/chat";
// Kept for the browser tab's lifetime so the chat survives page navigation
// and refreshes, but not across visits.
const STORAGE_KEY = "tv-assistant-chat";
// The backend accepts at most 20 messages of 2000 chars per request.
const MAX_HISTORY = 20;
const MAX_INPUT = 500;

const SUGGESTIONS = [
  "Best laptop under £1,000",
  "A phone with a great camera",
  "What's on offer right now?",
];

const loadMessages = (): TChatMessage[] => {
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    return saved ? (JSON.parse(saved) as TChatMessage[]) : [];
  } catch {
    return [];
  }
};

const saveMessages = (messages: TChatMessage[]) => {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  } catch {
    // Storage full or blocked (private mode) — the chat still works in memory.
  }
};

const ShoppingAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<TChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const restoredRef = useRef(false);

  // Restore the saved chat on first open (messages are only visible while
  // open, and sessionStorage isn't available during SSR).
  const toggleOpen = () => {
    if (!restoredRef.current) {
      restoredRef.current = true;
      setMessages(loadMessages());
    }
    setIsOpen((open) => !open);
  };

  useEffect(() => {
    if (!isOpen) return;
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isSending, error, isOpen]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const updateMessages = (next: TChatMessage[]) => {
    setMessages(next);
    saveMessages(next);
  };

  const send = async (text: string) => {
    const content = text.trim();
    if (!content || isSending) return;

    const history = [...messages, { role: "user" as const, content }];
    updateMessages(history);
    setInput("");
    setError(null);
    setIsSending(true);

    try {
      const res = await fetch(CHAT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          // Products are display-only; the backend needs just the text.
          messages: history
            .slice(-MAX_HISTORY)
            .map(({ role, content }) => ({ role, content })),
        }),
      });
      const json = await res.json().catch(() => null);

      if (!res.ok || !json?.success) {
        // 429 (too many messages) and 503 (assistant unavailable) carry a
        // customer-friendly message from the backend.
        setError(
          json?.message && res.status !== 500
            ? json.message
            : "Something went wrong. Please try again.",
        );
        return;
      }

      updateMessages([
        ...history,
        {
          role: "assistant",
          content: json.data.reply,
          products: json.data.products ?? [],
        },
      ]);
    } catch {
      setError("Couldn't reach the assistant. Check your connection and try again.");
    } finally {
      setIsSending(false);
    }
  };

  // Put the unanswered message back in the box so it can be re-sent.
  const retry = () => {
    const last = messages.at(-1);
    if (last?.role !== "user") return;
    updateMessages(messages.slice(0, -1));
    void send(last.content);
  };

  const reset = () => {
    updateMessages([]);
    setError(null);
    setInput("");
    inputRef.current?.focus();
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    void send(input);
  };

  // Enter sends, Shift+Enter adds a new line.
  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      void send(input);
    }
  };

  return (
    <>
      {/* Launcher */}
      <button
        type="button"
        onClick={toggleOpen}
        aria-label={isOpen ? "Close shopping assistant" : "Open shopping assistant"}
        aria-expanded={isOpen}
        className={cn(
          "fixed bottom-5 right-5 z-50 flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          isOpen && "max-sm:hidden",
        )}
      >
        {isOpen ? <X className="size-6" /> : <MessageCircle className="size-6" />}
      </button>

      {/* Panel: full screen on phones, floating card from sm up */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Shopping assistant"
          className="fixed z-50 flex flex-col overflow-hidden bg-background shadow-2xl inset-0 sm:inset-auto sm:bottom-24 sm:right-5 sm:h-[min(600px,calc(100vh-8rem))] sm:w-100 sm:rounded-xl sm:border"
        >
          {/* Header */}
          <div className="flex items-center gap-3 border-b bg-primary px-4 py-3 text-primary-foreground">
            <div className="flex size-8 items-center justify-center rounded-full bg-primary-foreground/15">
              <Sparkles className="size-4" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold leading-tight">Shopping Assistant</p>
              <p className="text-xs opacity-80">Ask me to find the right product</p>
            </div>
            {messages.length > 0 && (
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={reset}
                aria-label="Start a new conversation"
                title="New conversation"
                className="text-primary-foreground hover:bg-primary-foreground/15 hover:text-primary-foreground"
              >
                <RotateCcw className="size-4" />
              </Button>
            )}
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              onClick={() => setIsOpen(false)}
              aria-label="Close shopping assistant"
              className="text-primary-foreground hover:bg-primary-foreground/15 hover:text-primary-foreground"
            >
              <X className="size-4" />
            </Button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
            {messages.length === 0 && (
              <div className="space-y-4">
                <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-muted px-3.5 py-2.5 text-sm text-foreground">
                  Hi! Tell me what you&apos;re looking for — what you&apos;ll use it for and your
                  budget — and I&apos;ll find the best options in our store.
                </div>
                <div className="flex flex-wrap gap-2">
                  {SUGGESTIONS.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => void send(suggestion)}
                      className="rounded-full border border-primary/30 px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((message, index) => (
              <div
                key={index}
                className={cn(
                  "flex flex-col gap-2",
                  message.role === "user" ? "items-end" : "items-start",
                )}
              >
                <div
                  className={cn(
                    "max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm",
                    message.role === "user"
                      ? "rounded-tr-sm bg-primary text-primary-foreground"
                      : "rounded-tl-sm bg-muted text-foreground",
                  )}
                >
                  {message.content}
                </div>

                {message.products && message.products.length > 0 && (
                  // Closing on click matters on phones, where the panel
                  // covers the product page being opened.
                  <div
                    onClickCapture={(e) => {
                      if ((e.target as HTMLElement).closest("a")) setIsOpen(false);
                    }}
                    className="-mx-4 flex w-[calc(100%+2rem)] gap-3 overflow-x-auto px-4 pb-1"
                  >
                    {message.products.map((product) => (
                      <div key={product.id} className="w-36 shrink-0">
                        <ProductCard {...product} />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {isSending && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Loader2 className="size-4 animate-spin" />
                Finding the best options…
              </div>
            )}

            {error && (
              <div className="rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive">
                {error}{" "}
                {messages.at(-1)?.role === "user" && (
                  <button
                    type="button"
                    onClick={retry}
                    className="font-semibold underline underline-offset-2"
                  >
                    Try again
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Input */}
          <form onSubmit={onSubmit} className="flex items-end gap-2 border-t p-3">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder="e.g. A laptop for video editing under £1,500"
              rows={1}
              maxLength={MAX_INPUT}
              aria-label="Message"
              className="max-h-32 min-h-10 flex-1 resize-none rounded-lg border bg-background px-3 py-2 text-sm outline-none field-sizing-content placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
            />
            <Button
              type="submit"
              size="icon"
              disabled={!input.trim() || isSending}
              aria-label="Send message"
              className="size-10 shrink-0"
            >
              <Send className="size-4" />
            </Button>
          </form>
          <p className="px-3 pb-2 text-center text-[10px] text-muted-foreground">
            AI suggestions may be imperfect — check product details before buying.
          </p>
        </div>
      )}
    </>
  );
};

export default ShoppingAssistant;
