'use client';

import { useEffect, useRef } from 'react';
import type { Message } from '@/lib/definitions';
import { cn } from '@/lib/utils';

type ChatMessagesProps = {
  messages: Message[];
  currentUserId: string;
};

export function ChatMessages({ messages, currentUserId }: ChatMessagesProps) {
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView();
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div ref={scrollAreaRef} className="flex-1 overflow-y-auto p-6">
      <div className="flex flex-col gap-4">
        {messages.map((message) => {
          const isSender = message.senderId === currentUserId;
          return (
            <div
              key={message.id}
              className={cn(
                'flex items-end gap-2',
                isSender ? 'justify-end' : 'justify-start'
              )}
            >
              <div
                className={cn(
                  'max-w-xs rounded-lg px-4 py-2 md:max-w-md',
                  isSender
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-card'
                )}
              >
                <p className="text-sm">{message.text}</p>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
}
