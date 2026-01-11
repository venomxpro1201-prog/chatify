import { ChatList } from '@/components/chat/chat-list';
import { getChatsForUser, currentUser } from '@/lib/data';

export default async function ChatLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const chats = await getChatsForUser(currentUser.id);

  return (
    <div className="flex h-screen w-full overflow-hidden">
      <div className="w-full max-w-xs border-r bg-secondary/50">
        <ChatList chats={chats} currentUser={currentUser} />
      </div>
      <main className="flex-1">{children}</main>
    </div>
  );
}
