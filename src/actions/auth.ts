"use server";

import { redirect } from "next/navigation";

export async function login(email: string) {
    // TODO: Implement actual authentication
    console.log("Logging in user:", email);

    // Simulate successful login
    redirect("/");
}

export async function logout() {
    // TODO: Implement actual logout
    console.log("Logging out");
    redirect("/login");
}
