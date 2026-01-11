import { getChatById, currentUser } from '@/lib/data';
import { ChatHeader } from '@/components/chat/chat-header';
import { ChatMessages } from '@/components/chat/chat-messages';
import { MessageInput } from '@/components/chat/message-input';
import { notFound } from 'next/navigation';

export default async function ChatConversationPage({
  params,
}: {
  params: { chatId: string };
}) {
  const chat = await getChatById(params.chatId);

  if (!chat) {
    notFound();
  }

  const otherUser = chat.users.find((user) => user.id !== currentUser.id);

  if (!otherUser) {
    notFound();
  }

  return (
    <div className="flex h-screen flex-col">
      <ChatHeader user={otherUser} />
      <ChatMessages messages={chat.messages} currentUserId={currentUser.id} />
      <MessageInput chatId={chat.id} />
    </div>
  );
}
