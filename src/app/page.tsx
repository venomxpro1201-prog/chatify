import { redirect } from 'next/navigation';

export default function Home() {
  // In a real application, you would check for an active session.
  // For this scaffold, we redirect to the login page to start the user journey.
  redirect('/login');
}
