"use client";

import { addError } from "@/actions/errors";
import toast from "react-hot-toast";
import { useRef } from "react";

export default function IncidentForm() {
    const formRef = useRef<HTMLFormElement>(null);

    const handleSubmit = async (formData: FormData) => {
        // Add default status since it's removed from UI
        formData.append("status", "Open");

        const result = await addError(formData);
        if (result.success) {
            toast.success("Incident reported successfully!");
            formRef.current?.reset();
        } else {
            toast.error("Failed to report incident.");
        }
    };

    return (
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm mb-8">
            <h3 className="text-lg font-bold text-slate-800 mb-6">Report New Incident</h3>
            <form ref={formRef} action={handleSubmit} className="flex gap-4 items-end">
                <div className="flex-[3]">
                    <label htmlFor="title" className="block text-xs font-bold text-slate-400 uppercase mb-2">Issue Title</label>
                    <input
                        type="text"
                        name="title"
                        id="title"
                        required
                        placeholder="Describe the error..."
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all placeholder:text-slate-400"
                    />
                    {/* Hidden description for compatibility if needed, or update action to not require it */}
                    <input type="hidden" name="description" value="No description provided" />
                </div>

                <div className="flex-1">
                    <label htmlFor="severity" className="block text-xs font-bold text-slate-400 uppercase mb-2">Severity</label>
                    <select
                        name="severity"
                        id="severity"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    >
                        <option value="Low">Low</option>
                        <option value="High">High</option>
                        <option value="Critical">Critical</option>
                    </select>
                </div>

                <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl transition-colors shadow-lg shadow-blue-600/20 whitespace-nowrap h-[46px]">
                    Add Issue
                </button>
            </form>
        </div>
    );
}
