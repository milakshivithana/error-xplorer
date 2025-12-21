import { logout } from "@/actions/auth";
import pool from "@/lib/db";
import IncidentForm from "@/components/IncidentForm";
import IncidentActions from "@/components/IncidentActions";
import Sidebar from "@/components/Sidebar";
import Charts from "@/components/Charts";

export default async function Home() {
  let errors: any[] = [];

  try {
    const [rows] = await pool.query("SELECT * FROM incidents ORDER BY created_at DESC");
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
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900">
      <Sidebar />

      <div className="flex-1 ml-64 p-10">

        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">System Health Dashboard</h1>

          <div className="flex items-center gap-4 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm">
            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent border-none text-sm px-4 focus:outline-none w-64 placeholder:text-slate-400"
            />
            <div className="h-6 w-px bg-slate-200"></div>
            <select className="bg-transparent text-sm font-medium text-slate-600 focus:outline-none cursor-pointer">
              <option>All Severity</option>
              <option>High</option>
              <option>Low</option>
            </select>
            <select className="bg-transparent text-sm font-medium text-slate-600 focus:outline-none cursor-pointer">
              <option>All Status</option>
              <option>Open</option>
              <option>In Progress</option>
              <option>Resolved</option>
            </select>
            <button className="bg-[#1e293b] text-white px-6 py-2 rounded-xl text-sm font-bold hover:bg-slate-700 transition">
              Filter
            </button>
          </div>

          <form action={logout}>
            <button className="bg-red-500 hover:bg-red-600 text-white px-6 py-2.5 rounded-xl font-bold transition shadow-lg shadow-red-500/20">
              Logout
            </button>
          </form>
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