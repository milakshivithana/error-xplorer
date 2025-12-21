"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";

export default function FilterBar() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const [search, setSearch] = useState(searchParams.get("search") || "");
    const [severity, setSeverity] = useState(searchParams.get("severity") || "");
    const [status, setStatus] = useState(searchParams.get("status") || "");
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    // Instant Filtering with Debounce
    useEffect(() => {
        if (!isMounted) return;

        const timer = setTimeout(() => {
            const params = new URLSearchParams();
            if (search) params.set("search", search);
            if (severity && severity !== "All Severity") params.set("severity", severity);
            if (status && status !== "All Status") params.set("status", status);

            // Use scroll: false to maintain position
            router.push(`/?${params.toString()}#recent-incidents`, { scroll: false });
        }, 300);

        return () => clearTimeout(timer);
    }, [search, severity, status, router, isMounted]);

    const handleClear = () => {
        setSearch("");
        setSeverity("");
        setStatus("");
        router.push("/#recent-incidents", { scroll: false });
    };

    const hasFilters = search || (severity && severity !== "All Severity") || (status && status !== "All Status");

    return (
        <div className="flex items-center gap-4 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm">
            <input
                type="text"
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-transparent border-none text-sm px-4 focus:outline-none w-64 placeholder:text-slate-400"
            />
            <div className="h-6 w-px bg-slate-200"></div>
            <select
                value={severity}
                onChange={(e) => setSeverity(e.target.value)}
                className="bg-transparent text-sm font-medium text-slate-600 focus:outline-none cursor-pointer"
            >
                <option value="">All Severity</option>
                <option value="High">High</option>
                <option value="Low">Low</option>
                <option value="Critical">Critical</option>
            </select>
            <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="bg-transparent text-sm font-medium text-slate-600 focus:outline-none cursor-pointer"
            >
                <option value="">All Status</option>
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
            </select>

            {hasFilters && (
                <button
                    onClick={handleClear}
                    className="ml-2 text-rose-500 hover:text-rose-600 text-xs font-bold uppercase tracking-wider px-3 py-2 transition"
                >
                    Clear
                </button>
            )}
        </div>
    );
}
