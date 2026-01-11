export type User = {
  id: string;
  name: string;
  username: string;
  email: string;
  avatarUrl: string;
  online: boolean;
};

export type Message = {
  id: string;
  text: string;
  senderId: string;
  timestamp: number;
  read: boolean;
};

export type Chat = {
  id: string;
  users: User[];
  messages: Message[];
};

export type FriendRequest = {
  id: string;
  from: User;
  to: User;
  status: 'pending' | 'accepted' | 'declined';
};
