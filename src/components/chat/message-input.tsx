'use client';

import { useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Send } from 'lucide-react';
import { sendMessage } from '@/lib/actions';

export function MessageInput({ chatId }: { chatId: string }) {
  const formRef = useRef<HTMLFormElement>(null);

  const handleAction = async (formData: FormData) => {
    await sendMessage(chatId, formData);
    formRef.current?.reset();
  };

  return (
    <form
      ref={formRef}
      action={handleAction}
      className="flex items-center gap-4 border-t bg-card p-4"
    >
      <Textarea
        name="message"
        placeholder="Type a message..."
        className="flex-1 resize-none border-0 ring-0 focus-visible:ring-0 focus-visible:ring-offset-0"
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            formRef.current?.requestSubmit();
          }
        }}
      />
      <Button type="submit" size="icon">
        <Send className="h-5 w-5" />
        <span className="sr-only">Send</span>
      </Button>
    </form>
  );
}
