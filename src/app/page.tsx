import pool from "@/lib/db";
import { revalidatePath } from "next/cache";
import Link from "next/link";
import { cookies } from "next/headers";
import { logout } from "../actions/auth";
import Charts from "../components/Charts";

// Error එකක් මකා දැමීම සඳහා
async function deleteError(id: number) {
  "use server";
  try {
    await pool.execute("DELETE FROM ErrorLog WHERE id = ?", [id]);
    revalidatePath("/"); // පිටුව නැවුම් (Refresh) කිරීමට
  } catch (e) {
    console.error("Failed to delete", e);
  }
}

// Error එක විසඳුවා ලෙස ලකුණු කිරීමට
async function resolveError(id: number) {
  "use server";
  try {
    await pool.execute("UPDATE ErrorLog SET status = 'Resolved' WHERE id = ?", [id]);
    revalidatePath("/");
  } catch (e) {
    console.error("Failed to resolve", e);
  }
}

// Mark In Progress
async function markInProgress(id: number) {
  "use server";
  try {
    await pool.execute("UPDATE ErrorLog SET status = 'In Progress' WHERE id = ?", [id]);
    revalidatePath("/");
  } catch (e) {
    console.error("Failed to mark in progress", e);
  }
}

// අලුත් Error එකක් එකතු කිරීමට
async function addError(formData: FormData) {
  "use server";
  const title = formData.get("title");
  const description = formData.get("description");
  const severity = formData.get("severity");
  const status = formData.get("status") || 'Open';

  // දත්ත MySQL database එකට ඇතුළත් කිරීම
  try {
    await pool.execute(
      "INSERT INTO ErrorLog (title, description, severity, status) VALUES (?, ?, ?, ?)",
      [title, description, severity, status]
    );
    // Dashboard එක නැවුම් (refresh) කර නව දත්ත පෙන්වීමට
    revalidatePath("/");
  } catch (e) {
    console.error("Failed to add error", e);
  }
}

export default async function Home({ searchParams }: { searchParams: { q?: string, s?: string, st?: string } }) {
  const cookieStore = await cookies();
  const isLoggedIn = cookieStore.get("isLoggedIn");
  const userName = cookieStore.get("userName")?.value || "User";

  // 1. If NOT logged in, show Landing Page
  if (!isLoggedIn) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-8 text-white">
        <main className="flex w-full max-w-md flex-col items-center space-y-8 rounded-2xl bg-white/10 p-12 backdrop-blur-xl shadow-2xl ring-1 ring-white/20">
          <h1 className="text-4xl font-extrabold tracking-tight text-center">
            Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-400">ErrorXplorer</span>
          </h1>
          <p className="text-lg text-center text-white/80">
            Your ultimate tool for exploring and resolving errors efficiently.
          </p>

          <div className="flex w-full flex-col space-y-4">
            <Link
              href="/login"
              className="group relative flex w-full items-center justify-center overflow-hidden rounded-lg bg-white px-8 py-3 text-lg font-bold text-indigo-600 shadow-lg transition-all hover:bg-white/90 hover:scale-[1.02] active:scale-[0.98]"
            >
              <span className="relative z-10">Login</span>
            </Link>

            <Link
              href="/register"
              className="group relative flex w-full items-center justify-center overflow-hidden rounded-lg border-2 border-white px-8 py-3 text-lg font-bold text-white shadow-lg transition-all hover:bg-white/10 hover:scale-[1.02] active:scale-[0.98]"
            >
              <span className="relative z-10">Register</span>
            </Link>
          </div>
        </main>

        <footer className="absolute bottom-4 text-sm text-white/50">
          &copy; {new Date().getFullYear()} ErrorXplorer. All rights reserved.
        </footer>
      </div>
    );
  }

  // 2. If Logged In, show Dashboard
  let rows = [];
  let dbError = false;

  // Re-declare params
  const { q, s, st } = await searchParams || {};

  try {
    let query = "SELECT * FROM ErrorLog WHERE 1=1";
    const params = [];

    if (q) {
      query += " AND title LIKE ?";
      params.push(`%${q}%`);
    }
    if (s && s !== 'All') {
      query += " AND severity = ?";
      params.push(s);
    }
    if (st && st !== 'All') {
      query += " AND status = ?";
      params.push(st);
    }

    query += " ORDER BY createdAt DESC";

    const [result]: any = await pool.query(query, params);
    rows = result;
  } catch (error) {
    console.error("Database Error:", error);
    dbError = true;
    rows = [];
  }

  // Global Stats Calculation
  let globalStats = { total: 0, high: 0, resolved: 0, inProgress: 0 };
  try {
    const [allRows]: any = await pool.query("SELECT severity, status, resolved FROM ErrorLog");
    globalStats.total = allRows.length;
    globalStats.high = allRows.filter((r: any) => r.severity === 'High').length;
    globalStats.resolved = allRows.filter((r: any) => r.status === 'Resolved').length;
    globalStats.inProgress = allRows.filter((r: any) => r.status === 'In Progress').length;
  } catch (e) { /* ignore */ }

  const totalIncidents = globalStats.total;
  const highPriority = globalStats.high;
  const resolvedCount = globalStats.resolved;
  const inProgressCount = globalStats.inProgress;
  const openCount = totalIncidents - resolvedCount - inProgressCount;


  // Chart Data Preparation
  const severityData = [
    { name: 'High', value: highPriority },
    { name: 'Low', value: totalIncidents - highPriority },
  ];

  const statusData = [
    { name: 'Open', value: openCount },
    { name: 'In Progress', value: inProgressCount },
    { name: 'Resolved', value: resolvedCount },
  ];

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 font-sans overflow-hidden">
      {/* 1. Sidebar */}
      <aside className="w-64 bg-slate-900 text-white p-6 hidden md:flex flex-col">
        <h1 className="text-xl font-black text-blue-400 mb-10 tracking-tighter italic">ERRORXPLORER</h1>
        <nav className="flex-1 space-y-4">
          <Link href="/" className="block bg-blue-600 text-white p-3 rounded-xl font-bold text-center">Dashboard</Link>

        </nav>
        <div className="pt-6 border-t border-slate-800 flex items-center gap-3">
          <Link href="/profile" className="flex items-center gap-3 w-full hover:bg-slate-800 p-2 rounded-lg transition-colors group">
            <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center font-bold text-white group-hover:scale-110 transition-transform">{userName.charAt(0).toUpperCase()}</div>
            <span className="text-xs text-slate-400 group-hover:text-white transition-colors">{userName}</span>
          </Link>
        </div>
      </aside>

      {/* 2. Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h2 className="text-2xl font-bold">System Health Dashboard</h2>
          </div>

          {/* Search & Filter Bar (Moved to Header) */}
          <form className="flex flex-wrap gap-2 items-center bg-white p-1 rounded-xl border border-slate-200 shadow-sm">
            <input
              type="text"
              name="q"
              placeholder="Search..."
              defaultValue={q}
              className="w-32 md:w-48 bg-transparent px-3 py-1.5 text-xs focus:outline-none font-medium"
            />
            <div className="h-6 w-px bg-slate-200"></div>
            <select
              name="s"
              defaultValue={s}
              className="bg-transparent px-2 py-1.5 text-xs focus:outline-none font-medium text-slate-600"
            >
              <option value="All">All Severity</option>
              <option value="High">High</option>
              <option value="Low">Low</option>
            </select>
            <div className="h-6 w-px bg-slate-200"></div>
            <select
              name="st"
              defaultValue={st}
              className="bg-transparent px-2 py-1.5 text-xs focus:outline-none font-medium text-slate-600"
            >
              <option value="All">All Status</option>
              <option value="Open">Open</option>
              <option value="Resolved">Resolved</option>
            </select>
            <button type="submit" className="bg-slate-800 text-white px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-slate-700 transition">
              Filter
            </button>
            <Link href="/" className="text-slate-400 hover:text-red-500 px-2 text-xs font-bold transition">
              ✕
            </Link>
          </form>

          <form action={logout}>
            <button className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg transition-colors text-sm">
              Logout
            </button>
          </form>
        </header>

        {dbError ? (
          <div className="flex flex-col items-center justify-center h-96 text-center p-8 rounded-3xl bg-red-50 border border-red-200">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-16 h-16 text-red-500 mb-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
            </svg>
            <h3 className="text-2xl font-bold text-red-700 mb-2">Connection Error</h3>
            <p className="text-red-600 text-lg">Unable to connect to the database.</p>
            <p className="text-red-500 mt-1">Please check your server connection.</p>
          </div>
        ) : (
          <>
            {/* New Incident Form */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm mb-10">
              <h3 className="text-lg font-bold mb-4">Report New Incident</h3>
              <form action={addError} className="flex gap-4 items-end" autoComplete="off">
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

            {/* 3. Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                <p className="text-xs font-bold text-slate-400 uppercase">Total Incidents</p>
                <h4 className="text-3xl font-black mt-1">{totalIncidents}</h4>
              </div>
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                <p className="text-xs font-bold text-red-400 uppercase">Critical (High)</p>
                <h4 className="text-3xl font-black mt-1 text-red-600">{highPriority}</h4>
              </div>
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                <p className="text-xs font-bold text-amber-400 uppercase">In Progress</p>
                <h4 className="text-3xl font-black mt-1 text-amber-600">{inProgressCount}</h4>
              </div>
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                <p className="text-xs font-bold text-emerald-400 uppercase">Resolved</p>
                <h4 className="text-3xl font-black mt-1 text-emerald-600">{resolvedCount}</h4>
              </div>
            </div>

            {/* Charts Section */}
            {totalIncidents > 0 ? (
              <Charts severityData={severityData} statusData={statusData} />
            ) : (
              <div className="bg-emerald-50 p-12 rounded-3xl border border-emerald-100 shadow-sm mb-10 text-center flex flex-col items-center">
                <div className="bg-emerald-100 rounded-full w-24 h-24 flex items-center justify-center mb-6">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-12 h-12 text-emerald-600">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-emerald-900 mb-2">All Systems Operational!</h3>
                <p className="text-emerald-700 max-w-md mx-auto text-lg">
                  No issues found. Everything is running smoothly.
                </p>
              </div>
            )}

            {/* 4. Incident Feed */}
            <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
              {rows.length > 0 ? (
                <table className="w-full text-left">
                  <thead className="bg-slate-50 border-b border-slate-100">
                    <tr>
                      <th className="p-4 text-[10px] font-bold text-slate-400 uppercase">Issue</th>
                      <th className="p-4 text-[10px] font-bold text-slate-400 uppercase">Severity</th>
                      <th className="p-4 text-[10px] font-bold text-slate-400 uppercase">Created At</th>
                      <th className="p-4 text-[10px] font-bold text-slate-400 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {rows.map((error: any) => (
                      <tr key={error.id} className="border-b hover:bg-slate-50 transition">
                        <td className="p-4 font-bold text-sm">
                          <Link href={`/errors/${error.id}`} className="hover:text-blue-600 hover:underline">
                            {error.title}
                          </Link>
                        </td>
                        <td className="p-4">
                          <span className={`px-2 py-1 rounded-md text-[10px] font-bold ${error.severity === 'High' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'}`}>
                            {error.severity}
                          </span>
                        </td>
                        <td className="p-4 text-xs text-slate-500 font-medium">
                          {new Date(error.createdAt).toLocaleDateString()} <span className="text-slate-300">|</span> {new Date(error.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </td>

                        {/* Actions */}
                        <td className="p-4 flex gap-2">
                          {/* Resolve Button */}
                          {error.status !== 'Resolved' && (
                            <form action={async () => { "use server"; await resolveError(error.id); }}>
                              <button className="bg-emerald-500 text-white px-3 py-1 rounded-lg text-[10px] font-bold hover:bg-emerald-600 transition">
                                Resolve
                              </button>
                            </form>
                          )}

                          {/* In Progress Button */}
                          {error.status !== 'Resolved' && error.status !== 'In Progress' && (
                            <form action={async () => { "use server"; await markInProgress(error.id); }}>
                              <button className="bg-amber-500 text-white px-3 py-1 rounded-lg text-[10px] font-bold hover:bg-amber-600 transition">
                                In Progress
                              </button>
                            </form>
                          )}

                          {/* Delete Button */}
                          <form action={async () => { "use server"; await deleteError(error.id); }}>
                            <button className="bg-rose-500 text-white px-3 py-1 rounded-lg text-[10px] font-bold hover:bg-rose-600 transition">
                              Delete
                            </button>
                          </form>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className="p-16 text-center flex flex-col items-center">
                  <div className="bg-slate-50 rounded-full w-20 h-20 flex items-center justify-center mb-6">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10 text-slate-400">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2">No incidents found</h3>
                  <p className="text-slate-500 max-w-sm mb-8">
                    We couldn't find any incidents matching your search. Try adjusting your filters.
                  </p>
                  <Link href="/" className="bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-800 transition shadow-lg shadow-slate-200">
                    Clear Filters
                  </Link>
                </div>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
}