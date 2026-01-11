'use server';

import { redirect } from 'next/navigation';
import { z } from 'zod';
import { cookies } from 'next/headers';

const signInSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export async function signInWithEmail(prevState: any, formData: FormData) {
  const validatedFields = signInSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return {
      message: 'Invalid email or password.',
    };
  }

  // NOTE: This is a mock sign-in. In a real app, you'd call Firebase Auth.
  // The client-side will handle the actual Firebase login. This action
  // is now primarily for setting a session cookie.
  
  // You would get the user from Firebase here
  const mockUser = { id: 'mock-user-id', email: validatedFields.data.email };

  // Set a session cookie
  cookies().set('session', JSON.stringify(mockUser), { httpOnly: true, secure: process.env.NODE_ENV === 'production' });


  redirect('/chat');
}

const signUpSchema = z.object({
  username: z.string().min(3),
  email: z.string().email(),
  password: z.string().min(8, 'Password must be at least 8 characters.'),
});

export async function signUpWithEmail(prevState: any, formData: FormData) {
  const validatedFields = signUpSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Invalid data. Please check the fields.',
    };
  }

  // NOTE: This is a mock sign-up. The client-side will handle the actual
  // Firebase user creation. This server action can be used for things
  // like creating a user document in Firestore after successful client-side signup.

  // You would get the user from Firebase here
   const mockUser = { id: 'mock-user-id', email: validatedFields.data.email, username: validatedFields.data.username };

  // Set a session cookie
  cookies().set('session', JSON.stringify(mockUser), { httpOnly: true, secure: process.env.NODE_ENV === 'production' });

  redirect('/chat');
}

export async function signOut() {
  cookies().delete('session');
  redirect('/login');
}


export async function sendMessage(chatId: string, formData: FormData) {
    const message = formData.get('message') as string;
    if (!message || message.trim().length === 0) {
        return;
    }
    // In a real app, you would save this message to your database.
    console.log(`Sending message to chat ${chatId}: ${message}`);
    // Here you would revalidate the path to show the new message.
    // revalidatePath(`/chat/${chatId}`);
}

export async function sendFriendRequest(username: string) {
    console.log(`Sending friend request to ${username}`);
    return { success: true, message: `Friend request sent to ${username}.` };
}

export async function acceptFriendRequest(requestId: string) {
    console.log(`Accepted friend request ${requestId}`);
    return { success: true, message: 'Friend request accepted.' };
}

export async function declineFriendRequest(requestId: string) {
    console.log(`Declined friend request ${requestId}`);
    return { success: true, message: 'Friend request declined.' };
}

export async function updateProfile(formData: FormData) {
    const username = formData.get('username') as string;
    console.log(`Updating username to: ${username}`);
    // In a real app, update the user in the database.
    // revalidatePath('/settings');
    // revalidatePath('/chat');
    return { success: true, message: 'Profile updated successfully.' };
}