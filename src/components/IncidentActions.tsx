"use client";

import { deleteError, markInProgress, resolveError } from "@/actions/errors";
import toast from "react-hot-toast";

interface IncidentActionsProps {
    id: number;
    status: string;
}

export default function IncidentActions({ id, status }: IncidentActionsProps) {

    const handleResolve = async () => {
        const result = await resolveError(id);
        if (result.success) toast.success("Incident resolved successfully!");
        else toast.error("Failed to resolve incident.");
    };

    const handleMarkInProgress = async () => {
        const result = await markInProgress(id);
        if (result.success) toast.success("Marked as in progress!");
        else toast.error("Failed to update status.");
    };

    const handleDelete = async () => {
        if (!confirm("Are you sure you want to delete this incident?")) return;
        const result = await deleteError(id);
        if (result.success) toast.success("Incident deleted successfully!");
        else toast.error("Failed to delete incident.");
    };

    return (
        <div className="flex gap-2">
            {status !== 'Resolved' && (
                <button
                    onClick={handleResolve}
                    className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-1.5 rounded-full text-[12px] font-bold transition shadow-sm shadow-emerald-200"
                >
                    Resolve
                </button>
            )}

            <button
                onClick={handleDelete}
                className="bg-rose-500 hover:bg-rose-600 text-white px-4 py-1.5 rounded-full text-[12px] font-bold transition shadow-sm shadow-rose-200"
            >
                Delete
            </button>
        </div>
    );
}
