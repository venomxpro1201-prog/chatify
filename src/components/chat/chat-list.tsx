import Link from 'next/link';
import type { Chat, User } from '@/lib/definitions';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ScrollArea } from '@/components/ui/scroll-area';
import { MoreVertical, LogOut, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';
import { UserSearch } from './user-search';

type ChatListProps = {
  chats: Chat[];
  currentUser: User;
};

export function ChatList({ chats, currentUser }: ChatListProps) {
  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center justify-between border-b p-4">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarImage src={currentUser.avatarUrl} alt={currentUser.name} />
            <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold">{currentUser.name}</p>
            <p className="text-sm text-muted-foreground">@{currentUser.username}</p>
          </div>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <MoreVertical className="h-5 w-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem asChild>
              <Link href="/settings">
                <Settings className="mr-2 h-4 w-4" />
                <span>Settings</span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive focus:bg-destructive/10 focus:text-destructive" asChild>
                <Link href="/login">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </header>

      <div className="p-4">
        <UserSearch />
      </div>

      <ScrollArea className="flex-1">
        <nav className="p-4 pt-0">
          <ul className="space-y-1">
            {chats.map((chat) => {
              const otherUser = chat.users.find(u => u.id !== currentUser.id);
              if (!otherUser) return null;
              const lastMessage = chat.messages[chat.messages.length - 1];
              return (
                <li key={chat.id}>
                  <Link href={`/chat/${chat.id}`} passHref>
                    <div
                      className={cn(
                        'flex items-center gap-3 rounded-lg p-3 transition-colors hover:bg-card',
                        'group'
                      )}
                    >
                      <Avatar className="relative h-12 w-12">
                        <AvatarImage src={otherUser.avatarUrl} alt={otherUser.name} />
                        <AvatarFallback>{otherUser.name.charAt(0)}</AvatarFallback>
                         {otherUser.online && <div className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-background bg-green-500" />}
                      </Avatar>
                      <div className="flex-1 overflow-hidden">
                        <p className="truncate font-semibold">{otherUser.name}</p>
                        {lastMessage && (
                          <p className="truncate text-sm text-muted-foreground">
                            {lastMessage.senderId === currentUser.id && 'You: '}
                            {lastMessage.text}
                          </p>
                        )}
                      </div>
                      {lastMessage && !lastMessage.read && lastMessage.senderId !== currentUser.id && (
                        <div className="h-2.5 w-2.5 rounded-full bg-primary" />
                      )}
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </ScrollArea>
    </div>
  );
}
