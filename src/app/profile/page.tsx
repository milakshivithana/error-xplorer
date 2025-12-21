import { cookies } from 'next/headers';
import { updateProfile } from '../../actions/profile';
import Link from 'next/link';

export default async function ProfilePage() {
    const cookieStore = await cookies();
    const userName = cookieStore.get('userName')?.value || '';
    const userEmail = cookieStore.get('userEmail')?.value || '';

    return (
        <div className="flex h-screen bg-slate-50 text-slate-900 font-sans overflow-hidden">
            <aside className="w-64 bg-slate-900 text-white p-6 hidden md:flex flex-col">
                <h1 className="text-xl font-black text-blue-400 mb-10 tracking-tighter italic">ERRORXPLORER</h1>
                <nav className="flex-1 space-y-4">
                    <Link href="/" className="block text-slate-400 hover:text-white hover:bg-slate-800 p-3 rounded-xl font-bold text-center transition">Dashboard</Link>
                    <div className="pt-4 space-y-1">
                        <p className="text-[10px] font-bold text-slate-500 uppercase px-3">Account</p>
                        <Link href="/profile" className="block bg-blue-600 text-white p-3 rounded-xl font-bold text-center">Profile</Link>
                    </div>
                </nav>
                <div className="pt-6 border-t border-slate-800 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center font-bold">{userName.charAt(0).toUpperCase()}</div>
                    <span className="text-xs text-slate-400">{userName}</span>
                </div>
            </aside>

            <main className="flex-1 p-8 overflow-y-auto">
                <header className="mb-8 flex justify-between items-center">
                    <div>
                        <h2 className="text-2xl font-bold">Edit Profile</h2>
                    </div>
                    <Link href="/" className="text-sm font-bold text-slate-500 hover:text-slate-800">
                        &larr; Back to Dashboard
                    </Link>
                </header>

                <div className="max-w-xl bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                    <form action={updateProfile} className="space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-bold text-slate-700 mb-2">
                                Full Name
                            </label>
                            <input
                                type="text"
                                name="name"
                                id="name"
                                defaultValue={userName}
                                required
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-bold text-slate-700 mb-2">
                                Email Address
                            </label>
                            <input
                                type="email"
                                name="email"
                                id="email"
                                defaultValue={userEmail}
                                required
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div className="pt-4">
                            <button
                                type="submit"
                                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition-colors shadow-lg shadow-blue-200"
                            >
                                Save Changes
                            </button>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    );
}
