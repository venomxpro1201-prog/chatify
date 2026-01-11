import type { User } from '@/lib/definitions';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

export function ChatHeader({ user }: { user: User }) {
  return (
    <div className="flex items-center gap-4 border-b bg-card p-4">
      <Avatar className="h-10 w-10">
        <AvatarImage src={user.avatarUrl} alt={user.name} />
        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
      </Avatar>
      <div className="flex-1">
        <h2 className="font-semibold">{user.name}</h2>
        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <span
            className={cn(
              'h-2 w-2 rounded-full',
              user.online ? 'bg-green-500' : 'bg-gray-400'
            )}
          />
          <span>{user.online ? 'Online' : 'Offline'}</span>
        </div>
      </div>
    </div>
  );
}
