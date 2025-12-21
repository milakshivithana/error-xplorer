"use client";

import { updateProfile } from "@/actions/profile";
import toast from "react-hot-toast";
import Link from "next/link";

export default function ProfileForm() {
    const handleSubmit = async (formData: FormData) => {
        const result = await updateProfile(formData);
        if (result.success) {
            toast.success("Profile updated successfully!");
        } else {
            toast.error("Failed to update profile.");
        }
    };

    return (
        <form action={handleSubmit} className="space-y-6">
            <div className="flex items-center gap-6 mb-8">
                <div className="w-24 h-24 rounded-full bg-slate-100 flex items-center justify-center text-3xl font-bold text-slate-400 border-4 border-white shadow-lg">
                    N
                </div>
                <div>
                    <button type="button" className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition">
                        Change Photo
                    </button>
                    <p className="text-xs text-slate-400 mt-2">JPG, GIF or PNG. Max size of 800K</p>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
                <div>
                    <label htmlFor="firstName" className="block text-xs font-bold text-slate-400 uppercase mb-2">First Name</label>
                    <input
                        type="text"
                        name="firstName"
                        defaultValue="Nimal"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium text-slate-700"
                    />
                </div>
                <div>
                    <label htmlFor="lastName" className="block text-xs font-bold text-slate-400 uppercase mb-2">Last Name</label>
                    <input
                        type="text"
                        name="lastName"
                        defaultValue="Perera"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium text-slate-700"
                    />
                </div>
            </div>

            <div>
                <label htmlFor="email" className="block text-xs font-bold text-slate-400 uppercase mb-2">Email Address</label>
                <input
                    type="email"
                    name="email"
                    defaultValue="milakshivithana@example.com"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium text-slate-700"
                />
            </div>

            <div>
                <label htmlFor="bio" className="block text-xs font-bold text-slate-400 uppercase mb-2">Bio</label>
                <textarea
                    name="bio"
                    rows={4}
                    defaultValue="Senior Database Administrator managing critical infrastructure."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium text-slate-700 resize-none"
                ></textarea>
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
                <Link href="/">
                    <button type="button" className="px-6 py-2.5 rounded-xl font-bold text-slate-500 hover:bg-slate-50 transition">
                        Cancel
                    </button>
                </Link>
                <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl font-bold transition shadow-lg shadow-blue-500/20">
                    Save Changes
                </button>
            </div>
        </form>
    );
}
