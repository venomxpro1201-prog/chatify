import type { User, Chat, FriendRequest } from './definitions';

export const users: User[] = [
  { id: '1', name: 'Alice', username: 'alice', email: 'alice@example.com', avatarUrl: 'https://picsum.photos/seed/user1/200/200', online: true },
  { id: '2', name: 'Bob', username: 'bob', email: 'bob@example.com', avatarUrl: 'https://picsum.photos/seed/user2/200/200', online: false },
  { id: '3', name: 'Charlie', username: 'charlie', email: 'charlie@example.com', avatarUrl: 'https://picsum.photos/seed/user3/200/200', online: true },
  { id: '4', name: 'Diana', username: 'diana', email: 'diana@example.com', avatarUrl: 'https://picsum.photos/seed/user4/200/200', online: false },
  { id: '5', name: 'Eve', username: 'eve', email: 'eve@example.com', avatarUrl: 'https://picsum.photos/seed/user5/200/200', online: true },
  { id: '6', name: 'Frank', username: 'frank', email: 'frank@example.com', avatarUrl: 'https://picsum.photos/seed/user6/200/200', online: false },
];

export const currentUser: User = {
  id: '0',
  name: 'You',
  username: 'current_user',
  email: 'you@example.com',
  avatarUrl: 'https://picsum.photos/seed/currentUser/200/200',
  online: true
};

export const chats: Chat[] = [
  {
    id: 'chat-1',
    users: [currentUser, users[0]],
    messages: [
      { id: 'msg-1', text: "Hey! How's it going?", senderId: '1', timestamp: Date.now() - 100000, read: true },
      { id: 'msg-2', text: "Hey Alice! I'm doing great, thanks for asking. How about you?", senderId: '0', timestamp: Date.now() - 90000, read: true },
      { id: 'msg-3', text: "I'm good! Just working on the new project. It's challenging but fun.", senderId: '1', timestamp: Date.now() - 80000, read: false },
    ],
  },
  {
    id: 'chat-2',
    users: [currentUser, users[1]],
    messages: [
      { id: 'msg-4', text: "Hi Bob, do you have the files for the presentation?", senderId: '0', timestamp: Date.now() - 200000, read: true },
      { id: 'msg-5', text: "Yes, I'll send them over in a minute.", senderId: '2', timestamp: Date.now() - 190000, read: true },
    ],
  },
  {
    id: 'chat-3',
    users: [currentUser, users[2]],
    messages: [
       { id: 'msg-6', text: "Lunch today?", senderId: '3', timestamp: Date.now() - 300000, read: true },
       { id: 'msg-7', text: "Sounds good! Usual spot at 1pm?", senderId: '0', timestamp: Date.now() - 290000, read: true },
       { id: 'msg-8', text: "Perfect, see you then!", senderId: '3', timestamp: Date.now() - 280000, read: true },
    ],
  },
];

export const friendRequests: FriendRequest[] = [
  { id: 'req-1', from: users[3], to: currentUser, status: 'pending' },
  { id: 'req-2', from: users[4], to: currentUser, status: 'pending' },
];

// Mock database functions
export const getChatsForUser = async (userId: string) => {
  return chats.filter(chat => chat.users.some(user => user.id === userId));
};

export const getChatById = async (chatId: string) => {
  return chats.find(chat => chat.id === chatId);
};

export const getFriendRequestsForUser = async (userId: string) => {
  return friendRequests.filter(req => req.to.id === userId && req.status === 'pending');
};

export const findUserByUsername = async (username: string) => {
  if (!username) return null;
  return users.find(user => user.username.toLowerCase() === username.toLowerCase()) || null;
};
