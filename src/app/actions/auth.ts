'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function login(email: string) {
    // Simulate login delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    const name = email.split('@')[0];

    // Set cookies
    const cookieStore = await cookies();
    cookieStore.set('isLoggedIn', 'true');
    cookieStore.set('userName', name);
    cookieStore.set('userEmail', email);

    // Redirect to home
    redirect('/');
}

export async function logout() {
    const cookieStore = await cookies();
    cookieStore.delete('isLoggedIn');
    cookieStore.delete('userName');
    cookieStore.delete('userEmail');

    redirect('/');
}
