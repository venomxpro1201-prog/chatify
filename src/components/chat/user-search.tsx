'use client';

import { useState, useTransition } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Bell, Search, UserPlus, Check, X } from 'lucide-react';
import { findUserByUsername, getFriendRequestsForUser } from '@/lib/data';
import type { User, FriendRequest } from '@/lib/definitions';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { useToast } from '@/hooks/use-toast';
import {
  acceptFriendRequest,
  declineFriendRequest,
  sendFriendRequest,
} from '@/lib/actions';
import { Separator } from '../ui/separator';

export function UserSearch() {
  const [isPending, startTransition] = useTransition();
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResult, setSearchResult] = useState<User | null>(null);
  const [friendRequests, setFriendRequests] = useState<FriendRequest[]>([]);
  const { toast } = useToast();

  const handleSearch = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    startTransition(async () => {
      const user = await findUserByUsername(searchTerm);
      setSearchResult(user);
    });
  };

  const handleSendRequest = async (username: string) => {
    startTransition(async () => {
      const result = await sendFriendRequest(username);
      toast({
        title: result.success ? 'Success' : 'Error',
        description: result.message,
        variant: result.success ? 'default' : 'destructive',
      });
    });
  };

  const fetchFriendRequests = async () => {
    // In a real app, this would be the current user's ID
    const requests = await getFriendRequestsForUser('0');
    setFriendRequests(requests);
  };

  const handleAcceptRequest = async (requestId: string) => {
    startTransition(async () => {
      await acceptFriendRequest(requestId);
      setFriendRequests(requests => requests.filter(req => req.id !== requestId));
      toast({ title: 'Success', description: 'Friend request accepted.' });
    });
  };

  const handleDeclineRequest = async (requestId: string) => {
     startTransition(async () => {
      await declineFriendRequest(requestId);
      setFriendRequests(requests => requests.filter(req => req.id !== requestId));
      toast({ title: 'Success', description: 'Friend request declined.' });
    });
  };

  return (
    <div className="relative">
      <form onSubmit={handleSearch} className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Find friends..."
          className="pl-9"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </form>
      {searchResult && (
        <div className="absolute z-10 mt-2 w-full rounded-md border bg-card p-4 shadow-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10">
                <AvatarImage src={searchResult.avatarUrl} alt={searchResult.name} />
                <AvatarFallback>{searchResult.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold">{searchResult.name}</p>
                <p className="text-sm text-muted-foreground">@{searchResult.username}</p>
              </div>
            </div>
            <Button
              size="icon"
              variant="ghost"
              onClick={() => handleSendRequest(searchResult.username)}
              disabled={isPending}
            >
              <UserPlus className="h-5 w-5" />
            </Button>
          </div>
        </div>
      )}

      <Popover onOpenChange={(open) => open && fetchFriendRequests()}>
        <PopoverTrigger asChild>
          <Button variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full">
            <Bell className="h-5 w-5" />
             {friendRequests.length > 0 && <div className="absolute top-1 right-1.5 h-2 w-2 rounded-full bg-primary"/>}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-80">
          <div className="grid gap-4">
            <div className="space-y-2">
              <h4 className="font-medium leading-none">Friend Requests</h4>
              <p className="text-sm text-muted-foreground">
                Manage your incoming friend requests.
              </p>
            </div>
            <Separator />
            {friendRequests.length > 0 ? (
              <div className="grid gap-4">
                {friendRequests.map((req) => (
                  <div key={req.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                       <Avatar className="h-10 w-10">
                        <AvatarImage src={req.from.avatarUrl} alt={req.from.name} />
                        <AvatarFallback>{req.from.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold">{req.from.name}</p>
                        <p className="text-sm text-muted-foreground">@{req.from.username}</p>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <Button size="icon" variant="ghost" onClick={() => handleAcceptRequest(req.id)} disabled={isPending}>
                        <Check className="h-5 w-5 text-green-500" />
                      </Button>
                       <Button size="icon" variant="ghost" onClick={() => handleDeclineRequest(req.id)} disabled={isPending}>
                        <X className="h-5 w-5 text-red-500" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-sm text-muted-foreground">
                No new requests.
              </p>
            )}
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
