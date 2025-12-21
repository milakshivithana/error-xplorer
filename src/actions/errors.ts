'use server';

import pool from "@/lib/db";
import { revalidatePath } from "next/cache";

// Error එකක් මකා දැමීම සඳහා
export async function deleteError(id: number) {
    try {
        await pool.execute("DELETE FROM ErrorLog WHERE id = ?", [id]);
        revalidatePath("/"); // පිටුව නැවුම් (Refresh) කිරීමට
        return { success: true };
    } catch (e) {
        console.error("Failed to delete", e);
        return { success: false, error: "Failed to delete" };
    }
}

// Error එක විසඳුවා ලෙස ලකුණු කිරීමට
export async function resolveError(id: number) {
    try {
        await pool.execute("UPDATE ErrorLog SET status = 'Resolved' WHERE id = ?", [id]);
        revalidatePath("/");
        return { success: true };
    } catch (e) {
        console.error("Failed to resolve", e);
        return { success: false, error: "Failed to resolve" };
    }
}

// Mark In Progress
export async function markInProgress(id: number) {
    try {
        await pool.execute("UPDATE ErrorLog SET status = 'In Progress' WHERE id = ?", [id]);
        revalidatePath("/");
        return { success: true };
    } catch (e) {
        console.error("Failed to mark in progress", e);
        return { success: false, error: "Failed to mark in progress" };
    }
}

// අලුත් Error එකක් එකතු කිරීමට
export async function addError(formData: FormData) {
    const title = formData.get("title");
    const description = formData.get("description");
    const severity = formData.get("severity");
    const status = formData.get("status") || 'Open';

    // දත්ත MySQL database එකට ඇතුළත් කිරීම
    try {
        await pool.execute(
            "INSERT INTO ErrorLog (title, description, severity, status) VALUES (?, ?, ?, ?)",
            [title, description, severity, status]
        );
        // Dashboard එක නැවුම් (refresh) කර නව දත්ත පෙන්වීමට
        revalidatePath("/");
        return { success: true };
    } catch (e) {
        console.error("Failed to add error", e);
        return { success: false, error: "Failed to add error" };
    }
}
