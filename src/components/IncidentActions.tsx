"use client";

import { deleteError, markInProgress, resolveError } from "@/actions/errors";
import { useTransition } from "react";
import toast from "react-hot-toast";

interface IncidentActionsProps {
    id: number;
    status: string;
}

export default function IncidentActions({ id, status }: IncidentActionsProps) {
    const [isPending, startTransition] = useTransition();

    const handleResolve = () => {
        startTransition(async () => {
            const result = await resolveError(id);
            if (result.success) toast.success("Incident resolved!");
            else toast.error("Failed to resolve incident.");
        });
    };

    const handleMarkInProgress = () => {
        startTransition(async () => {
            const result = await markInProgress(id);
            if (result.success) toast.success("Marked as In Progress!");
            else toast.error("Failed to update status.");
        });
    };

    const handleDelete = () => {
        if (!confirm("Are you sure you want to delete this incident?")) return;
        startTransition(async () => {
            const result = await deleteError(id);
            if (result.success) toast.success("Incident deleted successfully!");
            else toast.error("Failed to delete incident.");
        });
    };

    return (
        <div className="flex gap-2">
            {status !== 'Resolved' && (
                <button
                    onClick={handleResolve}
                    disabled={isPending}
                    className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-1.5 rounded-full text-[12px] font-bold transition shadow-sm shadow-emerald-200 disabled:opacity-50"
                >
                    Resolve
                </button>
            )}
            {status !== 'In Progress' && status !== 'Resolved' && (
                <button
                    onClick={handleMarkInProgress}
                    disabled={isPending}
                    className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-1.5 rounded-full text-[12px] font-bold transition shadow-sm shadow-amber-200 disabled:opacity-50"
                >
                    In Progress
                </button>
            )}
            <button
                onClick={handleDelete}
                disabled={isPending}
                className="bg-rose-500 hover:bg-rose-600 text-white px-4 py-1.5 rounded-full text-[12px] font-bold transition shadow-sm shadow-rose-200 disabled:opacity-50"
            >
                Delete
            </button>
        </div>
    );
}
