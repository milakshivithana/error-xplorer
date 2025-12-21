"use server";

import { revalidatePath } from "next/cache";

export async function updateProfile(formData: FormData) {
    // Simulate delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // In a real app, you would validate and update the database here.
    // const firstName = formData.get("firstName");
    // ...

    console.log("Profile updated");
    revalidatePath("/profile");
    return { success: true };
}
