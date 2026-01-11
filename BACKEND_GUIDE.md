# ConnectSphere Backend Integration Guide

This guide provides instructions on how to transition from the mock backend to a production-ready backend using Firebase.

## Table of Contents
1.  [Firebase Project Setup](#1-firebase-project-setup)
2.  [Firebase Authentication](#2-firebase-authentication)
3.  [Firestore Database Setup](#3-firestore-database-setup)
4.  [Connecting the App to Firebase](#4-connecting-the-app-to-firebase)
5.  [Implementing Real-time Chat](#5-implementing-real-time-chat)

---

### 1. Firebase Project Setup

1.  **Create a Firebase Project:**
    *   Go to the [Firebase Console](https://console.firebase.google.com/).
    *   Click "Add project" and follow the setup steps.

2.  **Add Firebase to your Web App:**
    *   In your project's dashboard, click the web icon (`</>`) to add a new web app.
    *   Register your app and Firebase will provide you with a configuration object.

3.  **Store Firebase Config:**
    *   Create a file named `.env.local` in the root of your project.
    *   Add the Firebase config values to this file. **Important:** Prefix them with `NEXT_PUBLIC_` to make them accessible on the client-side.

    ```bash
    # .env.local

    NEXT_PUBLIC_FIREBASE_API_KEY="YOUR_API_KEY"
    NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="YOUR_AUTH_DOMAIN"
    NEXT_PUBLIC_FIREBASE_PROJECT_ID="YOUR_PROJECT_ID"
    NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="YOUR_STORAGE_BUCKET"
    NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="YOUR_MESSAGING_SENDER_ID"
    NEXT_PUBLIC_FIREBASE_APP_ID="YOUR_APP_ID"
    ```

---

### 2. Firebase Authentication

1.  **Enable Authentication Methods:**
    *   In the Firebase Console, go to **Authentication** > **Sign-in method**.
    *   Enable the providers you want to use:
        *   Email/Password
        *   Google
        *   Phone

2.  **Update Authentication Logic:**
    *   You will need to create a client-side Firebase utility file.
    *   Create `src/lib/firebase.ts`:

    ```typescript
    // src/lib/firebase.ts
    import { initializeApp, getApps, getApp } from "firebase/app";
    import { getAuth } from "firebase/auth";
    import { getFirestore } from "firebase/firestore";
    import { getStorage } from "firebase/storage";

    const firebaseConfig = {
      apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
      authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
      projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
      storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
      messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
      appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
    };

    // Initialize Firebase
    const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
    const auth = getAuth(app);
    const db = getFirestore(app);
    const storage = getStorage(app);

    export { app, auth, db, storage };
    ```

    *   The current app uses Next.js Server Actions for auth (`src/lib/actions.ts`). While convenient, Firebase Authentication is primarily a client-side SDK. You'll need to adapt the login/signup forms to call Firebase functions directly on the client, and then use the resulting ID token to securely interact with your server actions if needed.

---

### 3. Firestore Database Setup

1.  **Create a Firestore Database:**
    *   In the Firebase Console, go to **Firestore Database**.
    *   Click "Create database" and start in **production mode**.
    *   Choose a location for your database.

2.  **Define Data Structures (Collections):**
    *   **`users`**: Store user profile information.
        *   Document ID: `user.uid` from Firebase Auth.
        *   Fields: `username`, `email`, `photoURL`, `createdAt`.
    *   **`chats`**: Store information about chat rooms.
        *   Fields: `users` (an array of user IDs), `lastMessage`, `updatedAt`.
    *   **`messages`**: Sub-collection within each `chats` document.
        *   Collection Path: `chats/{chatId}/messages`
        *   Fields: `text`, `senderId`, `createdAt`, `imageUrl`.

3.  **Set Up Security Rules:**
    *   Go to **Firestore Database > Rules**.
    *   Add rules to secure your data. This is crucial.

    ```
    // Example Firestore Rules
    rules_version = '2';
    service cloud.firestore {
      match /databases/{database}/documents {
        // Users can only read/write their own profile
        match /users/{userId} {
          allow read, write: if request.auth.uid == userId;
        }

        // Users can only read/write chats they are a part of
        match /chats/{chatId} {
          allow read, write: if request.auth.uid in resource.data.users;
        }

        // Users can only read/write messages in chats they are a part of
        match /chats/{chatId}/messages/{messageId} {
          allow read, write: if request.auth.uid in get(/databases/$(database)/documents/chats/$(chatId)).data.users;
        }
      }
    }
    ```

---

### 4. Connecting the App to Firebase

*   **Refactor `src/lib/actions.ts`:**
    *   Replace all mock data manipulations with calls to the Firestore SDK.
    *   Use functions like `doc`, `getDoc`, `setDoc`, `addDoc`, `collection`, `query`, `where`, `getDocs` from `firebase/firestore`.

*   **Example: Searching for a user**

    ```typescript
    // In src/lib/actions.ts (conceptual)
    import { db } from '@/lib/firebase';
    import { collection, query, where, getDocs } from 'firebase/firestore';

    export async function searchUsers(username: string) {
      const usersRef = collection(db, 'users');
      const q = query(usersRef, where('username', '==', username));
      const querySnapshot = await getDocs(q);
      
      const users = [];
      querySnapshot.forEach((doc) => {
        users.push({ id: doc.id, ...doc.data() });
      });
      return users;
    }
    ```

---

### 5. Implementing Real-time Chat

*   The key to real-time chat is using Firestore's `onSnapshot` listener.
*   The component displaying messages (`src/components/chat/chat-messages.tsx`) needs to be refactored to use this.

*   **Example in `chat-messages.tsx`:**

    ```tsx
    // src/components/chat/chat-messages.tsx (conceptual)
    'use client';

    import { useState, useEffect, useRef } from 'react';
    import { db } from '@/lib/firebase';
    import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';

    export function ChatMessages({ chatId }) {
      const [messages, setMessages] = useState([]);
      const scrollRef = useRef(null);

      useEffect(() => {
        if (!chatId) return;

        const messagesRef = collection(db, 'chats', chatId, 'messages');
        const q = query(messagesRef, orderBy('createdAt', 'asc'));

        // onSnapshot listens for real-time updates
        const unsubscribe = onSnapshot(q, (querySnapshot) => {
          const newMessages = [];
          querySnapshot.forEach((doc) => {
            newMessages.push({ id: doc.id, ...doc.data() });
          });
          setMessages(newMessages);
        });

        // Cleanup listener on component unmount
        return () => unsubscribe();
      }, [chatId]);

      useEffect(() => {
        // Auto-scroll logic
        scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, [messages]);
      
      // ... JSX to render messages
    }
    ```

By following these steps, you can replace the current mock implementation with a fully functional, scalable, and real-time backend using Firebase.
