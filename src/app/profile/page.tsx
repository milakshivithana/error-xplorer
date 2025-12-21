import { logout } from "@/actions/auth";
import ProfileForm from "@/components/ProfileForm";

export default function ProfilePage() {
    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900">

            {/* Navigation Bar */}
            <nav className="bg-[#0B1120] text-white px-10 py-4 flex items-center justify-between sticky top-0 z-50">
                <div className="flex items-center gap-8">
                    <h1 className="text-xl font-bold italic tracking-wider text-blue-400">ERRORXPLORER</h1>
                    <a href="/#recent-incidents" className="text-slate-300 hover:text-white px-4 py-2 rounded-lg text-sm font-medium transition">
                        Dashboard
                    </a>
                </div>

                <div className="flex items-center gap-4">
                    <a href="/profile" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition shadow-lg shadow-blue-900/20">
                        Profile
                    </a>
                    <form action={logout}>
                        <button className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-xl text-sm font-bold transition shadow-lg shadow-red-500/20">
                            Logout
                        </button>
                    </form>
                </div>
            </nav>

            <div className="p-10 max-w-7xl mx-auto">

                {/* Header */}
                <div className="flex justify-between items-center mb-10">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Profile Settings</h1>
                        <p className="text-slate-400 mt-1">Manage your account information and preferences</p>
                    </div>
                </div>

                <div className="max-w-2xl">
                    {/* Profile Card */}
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 mb-8">
                        <h2 className="text-lg font-bold text-slate-800 mb-6">Personal Information</h2>
                        <ProfileForm />
                    </div>

                    {/* Security Card */}
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 opacity-60 pointer-events-none">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-lg font-bold text-slate-800">Security</h2>
                            <span className="bg-slate-100 text-slate-500 px-3 py-1 rounded-full text-xs font-bold">Coming Soon</span>
                        </div>
                        <p className="text-sm text-slate-400">Password change and 2FA settings will be available in the next update.</p>
                    </div>
                </div>

            </div>
        </div>
    );
}
