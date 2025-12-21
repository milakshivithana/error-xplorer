"use server";

import pool from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function addError(formData: FormData) {
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const severity = formData.get("severity") as string;
    const status = formData.get("status") as string;

    try {
        // Ensure table exists (temporary safety measure for demo)
        await pool.query(`
      CREATE TABLE IF NOT EXISTS incidents (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        severity VARCHAR(50),
        status VARCHAR(50),
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

        await pool.query(
            "INSERT INTO incidents (title, description, severity, status) VALUES (?, ?, ?, ?)",
            [title, description, severity, status]
        );

        revalidatePath("/");
        return { success: true };
    } catch (error) {
        console.error("Failed to add error:", error);
        return { success: false };
    }
}

export async function resolveError(id: number) {
    try {
        await pool.query("UPDATE incidents SET status = 'Resolved' WHERE id = ?", [id]);
        revalidatePath("/");
        return { success: true };
    } catch (error) {
        console.error("Failed to resolve error:", error);
        return { success: false };
    }
}

export async function markInProgress(id: number) {
    try {
        await pool.query("UPDATE incidents SET status = 'In Progress' WHERE id = ?", [id]);
        revalidatePath("/");
        return { success: true };
    } catch (error) {
        console.error("Failed to mark in progress:", error);
        return { success: false };
    }
}

export async function deleteError(id: number) {
    try {
        await pool.query("DELETE FROM incidents WHERE id = ?", [id]);
        revalidatePath("/");
        return { success: true };
    } catch (error) {
        console.error("Failed to delete error:", error);
        return { success: false };
    }
}
