'use client';

import { database } from '@/lib/firebase/client';
import { useAuth } from '@/contexts/AuthContext';
import {
  limitToLast,
  onValue,
  orderByChild,
  push,
  query,
  ref,
  serverTimestamp,
} from 'firebase/database';
import { Send } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface Message {
  id: string;
  uid: string;
  displayName: string;
  text: string;
  createdAt: number;
}

function formatTime(timestamp: number): string {
  return new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(timestamp));
}

function formatDay(timestamp: number): string {
  const date = new Date(timestamp);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  if (date.toDateString() === today.toDateString()) return 'Today';
  if (date.toDateString() === yesterday.toDateString()) return 'Yesterday';

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: date.getFullYear() !== today.getFullYear() ? 'numeric' : undefined,
  }).format(date);
}

const MESSAGES_REF = 'global-chat/messages';
const MESSAGE_LIMIT = 100;

export default function Chat() {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Subscribe to real-time messages
  useEffect(() => {
    const messagesQuery = query(
      ref(database, MESSAGES_REF),
      orderByChild('createdAt'),
      limitToLast(MESSAGE_LIMIT),
    );

    const unsubscribe = onValue(messagesQuery, (snapshot) => {
      if (!snapshot.exists()) {
        setMessages([]);
        return;
      }

      const data = snapshot.val() as Record<string, Omit<Message, 'id'>>;
      const parsed: Message[] = Object.entries(data)
        .map(([id, msg]) => ({ id, ...msg }))
        .sort((a, b) => a.createdAt - b.createdAt);

      setMessages(parsed);
    });

    return () => unsubscribe();
  }, []);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    const trimmed = text.trim();
    if (!trimmed || !user) return;

    setSending(true);
    setText('');

    try {
      await push(ref(database, MESSAGES_REF), {
        uid: user.uid,
        displayName: user.displayName ?? user.email ?? 'Anonymous',
        text: trimmed,
        createdAt: serverTimestamp(),
      });
    } catch (error) {
      console.error('Failed to send message:', error);
      setText(trimmed); // Restore text on error
    } finally {
      setSending(false);
      inputRef.current?.focus();
    }
  };

  // Group messages by day for date separators
  const groupedMessages = messages.reduce<{ day: string; msgs: Message[] }[]>(
    (groups, msg) => {
      const day = formatDay(msg.createdAt);
      const last = groups[groups.length - 1];
      if (last && last.day === day) {
        last.msgs.push(msg);
      } else {
        groups.push({ day, msgs: [msg] });
      }
      return groups;
    },
    [],
  );

  return (
    <div className="flex h-190 flex-col overflow-hidden border-zinc-200 dark:border-zinc-800 md:rounded-xl md:border">
      {/* Header */}
      <div className="border-b border-zinc-200 bg-white px-6 py-4 dark:border-zinc-800 dark:bg-zinc-950">
        <h1 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
          Global Chat
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Open to everyone &mdash; messages update in real time
        </p>
      </div>

      {/* Message list */}
      <div className="flex-1 overflow-y-auto px-4 py-4 md:px-6">
        {messages.length === 0 ? (
          <div className="flex h-full items-center justify-center">
            <p className="text-sm text-zinc-400 dark:text-zinc-500">
              No messages yet. Say hello!
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {groupedMessages.map(({ day, msgs }) => (
              <div key={day}>
                {/* Date separator */}
                <div className="my-4 flex items-center gap-3">
                  <div className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
                  <span className="text-xs font-medium text-zinc-400 dark:text-zinc-500">
                    {day}
                  </span>
                  <div className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
                </div>

                {/* Messages for this day */}
                <div className="space-y-3">
                  {msgs.map((msg) => {
                    const isOwn = msg.uid === user?.uid;
                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col gap-1 ${isOwn ? 'items-end' : 'items-start'}`}
                      >
                        {/* Sender name (only for others) */}
                        {!isOwn && (
                          <span className="px-1 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                            {msg.displayName}
                          </span>
                        )}

                        {/* Bubble */}
                        <div
                          className={`max-w-[75%] rounded-2xl px-4 py-2 text-sm leading-relaxed ${
                            isOwn
                              ? 'rounded-tr-sm bg-zinc-900 text-zinc-50 dark:bg-zinc-50 dark:text-zinc-900'
                              : 'rounded-tl-sm bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-50'
                          }`}
                        >
                          {msg.text}
                        </div>

                        {/* Timestamp */}
                        <span className="px-1 text-xs text-zinc-400 dark:text-zinc-500">
                          {formatTime(msg.createdAt)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>
        )}
      </div>

      {/* Input area */}
      <div className="border-t border-zinc-200 bg-white px-4 py-4 dark:border-zinc-800 dark:bg-zinc-950 md:px-6">
        <form
          className="flex items-center gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage();
          }}
        >
          <Input
            ref={inputRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
              }
            }}
            placeholder="Type a message..."
            autoComplete="off"
            disabled={sending || !user}
            className="flex-1"
          />
          <Button
            type="submit"
            size="icon"
            disabled={!text.trim() || sending || !user}
            aria-label="Send message"
          >
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}
