"use client";

import { useEffect, useRef, useState } from "react";
import socket from "../../lib/chat/socket";
import { Message } from "@/lib/types";
import { joinChat, sendMessage, getMessages } from "@/lib/chat/chat";
import { Input } from "../ui/Input";
import { Button } from "../ui/Button";
import { toast } from "sonner";
import { Send } from "lucide-react";

type Props = {
  personId: string;
  personModel: string;
  chatId: string;
};

function formatTime(value?: string | Date) {
  if (!value) return "";
  return new Date(value).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function Chat({ personId, personModel, chatId }: Props) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [content, setContent] = useState("");
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    joinChat(personId, personModel);

    const loadHistory = async () => {
      const history = await getMessages(chatId);
      setMessages(history);
    };
    loadHistory();

    const onNewMessage = (message: Message) => {
      setMessages((prev) => {
        if (prev.some((m) => String(m._id) === String(message._id))) {
          return prev;
        }
        return [...prev, message];
      });
    };
    const onError = (payload: { message?: string }) => {
      toast.error(payload?.message || "Chat error");
    };

    socket.on("newMessage", onNewMessage);
    socket.on("chatError", onError);

    return () => {
      socket.off("newMessage", onNewMessage);
      socket.off("chatError", onError);
    };
  }, [personId, personModel, chatId]);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    list.scrollTo({ top: list.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!content.trim()) return;
    sendMessage(chatId, content.trim());
    setContent("");
  };

  return (
    <div className="flex h-[min(70vh,640px)] w-full flex-col overflow-hidden rounded-2xl border border-line/80 bg-white/75 shadow-[0_24px_60px_-40px_rgba(12,18,34,0.45)] backdrop-blur-sm">
      <div className="flex shrink-0 items-center gap-3 border-b border-line/70 px-5 py-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-sm font-medium text-paper">
          S
        </div>
        <div>
          <p className="font-display text-lg text-ink">Syncore Support</p>
          <p className="text-xs text-sea">Online · usually replies soon</p>
        </div>
      </div>

      <div
        ref={listRef}
        className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-5 sm:px-5"
      >
        {messages.length === 0 && (
          <div className="flex h-full min-h-48 flex-col items-center justify-center text-center">
            <p className="font-display text-xl text-ink/80">
              Start the conversation
            </p>
            <p className="mt-2 max-w-xs text-sm text-ink/45">
              Ask about cards, transfers, or your account — support will see it
              here.
            </p>
          </div>
        )}

        {messages.map((message) => {
          const mine = String(message.sender) === String(personId);
          return (
            <div
              key={message._id}
              className={`flex ${mine ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 sm:max-w-[75%] ${
                  mine
                    ? "rounded-br-md bg-ink text-paper"
                    : "rounded-bl-md border border-line bg-mist/90 text-ink"
                }`}
              >
                <p className="whitespace-pre-wrap text-sm leading-relaxed">
                  {message.content}
                </p>
                <p
                  className={`mt-1 text-[10px] ${
                    mine ? "text-paper/45" : "text-ink/35"
                  }`}
                >
                  {formatTime(message.createdAt)}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="shrink-0 border-t border-line/70 bg-white/80 p-3 sm:p-4">
        <form
          className="flex items-end gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
        >
          <Input
            type="text"
            placeholder="Write a message…"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="border-line bg-white"
          />
          <Button
            type="submit"
            className="landing-cta w-auto shrink-0 bg-sea px-4 hover:bg-sea-deep"
          >
            <Send className="h-4 w-4" />
            <span className="hidden sm:inline">Send</span>
          </Button>
        </form>
      </div>
    </div>
  );
}
