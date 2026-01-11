import { MessageCircle } from 'lucide-react';

export default function ChatPage() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 bg-background">
      <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary/10">
        <MessageCircle className="h-12 w-12 text-primary" />
      </div>
      <div className="text-center">
        <h2 className="text-2xl font-semibold">Welcome to ConnectSphere</h2>
        <p className="text-muted-foreground">
          Select a chat to start messaging or find new friends.
        </p>
      </div>
    </div>
  );
}
