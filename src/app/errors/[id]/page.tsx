import pool from "@/lib/db";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function ErrorDetailPage({ params }: { params: { id: string } }) {
    const { id } = await params; // Await params in Next.js 15+

    let errorLog = null;
    try {
        const [rows]: any = await pool.query("SELECT * FROM ErrorLog WHERE id = ?", [id]);
        if (rows.length > 0) {
            errorLog = rows[0];
        }
    } catch (e) {
        console.error(e);
    }

    if (!errorLog) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-slate-50 p-8 font-sans">
            <div className="max-w-3xl mx-auto">
                <Link href="/" className="inline-flex items-center text-sm font-bold text-slate-400 hover:text-blue-600 mb-6 transition-colors">
                    ← Back to Dashboard
                </Link>

                <div className="bg-white rounded-3xl shadow-lg border border-slate-200 overflow-hidden">
                    <div className="p-8 border-b border-slate-100 bg-slate-50/50">
                        <div className="flex justify-between items-start mb-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider ${errorLog.severity === 'High' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'}`}>
                                {errorLog.severity} Priority
                            </span>
                            <span className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider ${errorLog.status === 'Resolved' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'}`}>
                                {errorLog.status || 'Open'}
                            </span>
                        </div>
                        <h1 className="text-3xl font-black text-slate-900 mb-2">{errorLog.title}</h1>
                        <p className="text-slate-400 text-sm font-mono">ID: #{errorLog.id} • Reported on {new Date(errorLog.createdAt).toLocaleString()}</p>
                    </div>

                    <div className="p-8 space-y-8">
                        <div>
                            <h3 className="text-xs font-bold text-slate-400 uppercase mb-3">Description</h3>
                            <p className="text-slate-700 leading-relaxed bg-slate-50 p-6 rounded-2xl border border-slate-100 whitespace-pre-wrap">
                                {errorLog.description || <span className="text-slate-400 italic">No description provided.</span>}
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                                <p className="text-xs font-bold text-slate-400 uppercase mb-1">Status</p>
                                <p className="font-bold text-slate-700">{errorLog.status || 'Open'}</p>
                            </div>
                            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                                <p className="text-xs font-bold text-slate-400 uppercase mb-1">Resolution</p>
                                <p className="font-bold text-slate-700">{errorLog.resolved ? 'True' : 'False'}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
