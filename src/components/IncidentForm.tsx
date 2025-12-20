"use client";

import { addError } from "@/app/actions/errors";
import toast from "react-hot-toast";
import { useRef } from "react";

export default function IncidentForm() {
    const formRef = useRef<HTMLFormElement>(null);

    const handleSubmit = async (formData: FormData) => {
        const result = await addError(formData);
        if (result.success) {
            toast.success("Incident reported successfully!");
            formRef.current?.reset();
        } else {
            toast.error("Failed to report incident.");
        }
    };

    return (
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm mb-10">
            <h3 className="text-lg font-bold mb-4">Report New Incident</h3>
            <form ref={formRef} action={handleSubmit} className="flex gap-4 items-end">
                <div className="flex-1">
                    <input
                        type="text"
                        name="title"
                        id="title"
                        required
                        placeholder="Issue Title..."
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 mb-2"
                    />
                    <textarea
                        name="description"
                        id="description"
                        placeholder="Detailed Description..."
                        rows={2}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    ></textarea>
                </div>
                <div className="w-48">
                    <label htmlFor="severity" className="block text-xs font-bold text-slate-400 uppercase mb-1">Severity</label>
                    <select
                        name="severity"
                        id="severity"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 mb-2"
                    >
                        <option value="Low">Low</option>
                        <option value="High">High</option>
                    </select>
                    <label htmlFor="status" className="block text-xs font-bold text-slate-400 uppercase mb-1">Status</label>
                    <select
                        name="status"
                        id="status"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="Open">Open</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                    </select>
                </div>
                <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-xl transition-colors">
                    Add Issue
                </button>
            </form>
        </div>
    );
}
