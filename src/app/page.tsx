import { logout } from "@/actions/auth";
import pool from "@/lib/db";
import IncidentForm from "@/components/IncidentForm";
import IncidentActions from "@/components/IncidentActions";
import Charts from "@/components/Charts";
import FilterBar from "@/components/FilterBar";
import { Suspense } from "react";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; severity?: string; status?: string }>;
}) {
  let errors: any[] = [];
  const params = await searchParams;

  try {
    let query = "SELECT * FROM incidents";
    const queryParams: any[] = [];
    const conditions: string[] = [];

    if (params?.search) {
      conditions.push("(title LIKE ? OR description LIKE ?)");
      queryParams.push(`%${params.search}%`, `%${params.search}%`);
    }

    if (params?.severity) {
      conditions.push("severity = ?");
      queryParams.push(params.severity);
    }

    if (params?.status) {
      conditions.push("status = ?");
      queryParams.push(params.status);
    }

    if (conditions.length > 0) {
      query += " WHERE " + conditions.join(" AND ");
    }

    query += " ORDER BY created_at DESC";

    const [rows] = await pool.query(query, queryParams);
    errors = rows as any[];
  } catch (error) {
    console.error("Failed to fetch incidents:", error);
  }

  // Calculate Chart Data
  const highCount = errors.filter(e => e.severity === 'High' || e.severity === 'Critical').length;
  const lowCount = errors.filter(e => e.severity === 'Low').length;
  const severityData = [
    { name: 'High', value: highCount },
    { name: 'Low', value: lowCount },
  ];

  const openCount = errors.filter(e => e.status === 'Open').length;
  const inProgressCount = errors.filter(e => e.status === 'In Progress').length;
  const resolvedCount = errors.filter(e => e.status === 'Resolved').length;
  const statusData = [
    { name: 'Open', value: openCount },
    { name: 'In Progress', value: inProgressCount },
    { name: 'Resolved', value: resolvedCount },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">

      {/* Navigation Bar */}
      <nav className="bg-[#0B1120] text-white px-10 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-8">
          <h1 className="text-xl font-bold italic tracking-wider text-blue-400">ERRORXPLORER</h1>
          <a href="/#recent-incidents" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition shadow-lg shadow-blue-900/20">
            Dashboard
          </a>
        </div>

        <div className="flex items-center gap-4">
          <a href="/profile" className="text-slate-300 hover:text-white px-4 py-2 rounded-lg text-sm font-medium transition">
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

        {/* Page Header */}
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">System Health Dashboard</h1>
        </div>

        {/* Form */}
        <IncidentForm />

        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-6 mb-10">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Total Incidents</h3>
            <p className="text-5xl font-extrabold text-slate-800">{errors.length}</p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <h3 className="text-red-400 text-xs font-bold uppercase tracking-wider mb-2">Critical (High)</h3>
            <p className="text-5xl font-extrabold text-red-500">
              {highCount}
            </p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <h3 className="text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">In Progress</h3>
            <p className="text-5xl font-extrabold text-amber-500">
              {inProgressCount}
            </p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <h3 className="text-emerald-400 text-xs font-bold uppercase tracking-wider mb-2">Resolved</h3>
            <p className="text-5xl font-extrabold text-emerald-500">
              {resolvedCount}
            </p>
          </div>
        </div>

        {/* Charts */}
        <Charts severityData={severityData} statusData={statusData} />

        {/* Error List Header & Filters */}
        <div id="recent-incidents" className="flex justify-between items-center mb-6 pt-20 -mt-20">
          <h2 className="text-xl font-bold text-slate-800">Recent Incidents</h2>
          <Suspense fallback={<div className="text-sm text-slate-400">Loading filters...</div>}>
            <FilterBar />
          </Suspense>
        </div>

        {/* Error List */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-6 border-b border-slate-50 bg-white grid grid-cols-12 gap-4">
            <h2 className="col-span-6 text-xs font-bold text-slate-400 uppercase tracking-wider">Issue</h2>
            <h2 className="col-span-3 text-xs font-bold text-slate-400 uppercase tracking-wider">Severity</h2>
            <h2 className="col-span-3 text-xs font-bold text-slate-400 uppercase tracking-wider">Actions</h2>
          </div>
          <div className="divide-y divide-slate-50">
            {errors.map((error) => (
              <div key={error.id} className="p-6 grid grid-cols-12 gap-4 items-center hover:bg-slate-50 transition-colors">
                <div className="col-span-6">
                  <p className="font-bold text-slate-800 text-lg">{error.title}</p>
                </div>

                <div className="col-span-3">
                  <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider ${error.severity === 'High' || error.severity === 'Critical'
                    ? 'bg-red-100 text-red-600'
                    : error.severity === 'Low'
                      ? 'bg-blue-100 text-blue-600'
                      : 'bg-orange-100 text-orange-600'
                    }`}>
                    {error.severity}
                  </span>
                </div>

                <div className="col-span-3">
                  <IncidentActions id={error.id} status={error.status} />
                </div>
              </div>
            ))}
            {errors.length === 0 && (
              <div className="p-12 text-center text-slate-400">
                All systems operational. No incidents to report.
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}