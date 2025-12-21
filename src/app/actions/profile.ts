'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function updateProfile(formData: FormData) {
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;

    const cookieStore = await cookies();
    cookieStore.set('userName', name);
    cookieStore.set('userEmail', email);

    redirect('/');
}
