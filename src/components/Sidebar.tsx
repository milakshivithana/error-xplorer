import Link from "next/link";

export default function Sidebar() {
    return (
        <aside className="w-64 bg-[#0B1120] text-white flex flex-col h-screen fixed left-0 top-0">
            <div className="p-6">
                <h1 className="text-xl font-bold italic tracking-wider text-blue-400">ERRORXPLORER</h1>
            </div>

            <nav className="flex-1 px-4 py-4 space-y-6">
                <div>
                    <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-xl text-center shadow-lg shadow-blue-900/20">
                        Dashboard
                    </button>
                </div>

                {/* Removed Account section */}
            </nav>

            <div className="p-4 border-t border-slate-800">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 font-medium">
                        N
                    </div>
                    <div className="flex-1">
                        <p className="text-sm font-medium text-slate-200">milakshivithana</p>
                        <p className="text-xs text-slate-500">View Profile</p>
                    </div>
                </div>
            </div>
        </aside>
    );
}
