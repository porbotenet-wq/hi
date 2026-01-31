import { useState, useEffect } from "react";
import axios from "axios";

// API Base URL
const API_URL = ""; // Proxy handles this in dev

interface Project {
  id: string;
  name: string;
  address?: string;
}

interface Contractor {
  id: string;
  name: string;
  discipline_rating: number;
}

interface WorkItem {
  id: string;
  work_type_name: string;
  planned_volume: number;
  unit: string;
  status: string;
}

const Home = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [contractors, setContractors] = useState<Contractor[]>([]);
  const [workItems, setWorkItems] = useState<WorkItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [pRes, cRes, wRes] = await Promise.all([
          axios.get(`${API_URL}/projects`),
          axios.get(`${API_URL}/contractors`),
          axios.get(`${API_URL}/work-items`),
        ]);
        setProjects(pRes.data);
        setContractors(cRes.data);
        setWorkItems(wRes.data);
      } catch (err) {
        console.error("Error fetching data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="p-4">Loading dashboard...</div>;

  return (
    <div className="p-4 max-w-4xl mx-auto space-y-8">
      <h1 className="text-2xl font-bold">Construction Control Dashboard</h1>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Projects Section */}
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-xl font-semibold mb-3">Projects</h2>
          {projects.length === 0 ? (
            <p className="text-gray-500">No projects found.</p>
          ) : (
            <ul className="space-y-2">
              {projects.map((p) => (
                <li key={p.id} className="border-b pb-2 last:border-0">
                  <div className="font-medium">{p.name}</div>
                  <div className="text-sm text-gray-500">{p.address || "No address"}</div>
                  <div className="text-xs text-gray-400 font-mono mt-1 select-all bg-gray-50 p-1 rounded inline-block">
                    ID: {p.id}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Contractors Section */}
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-xl font-semibold mb-3">Contractors</h2>
          {contractors.length === 0 ? (
            <p className="text-gray-500">No contractors found.</p>
          ) : (
            <ul className="space-y-2">
              {contractors.map((c) => (
                <li key={c.id} className="border-b pb-2 last:border-0">
                  <div className="font-medium">{c.name}</div>
                  <div className="text-sm text-gray-500">Rating: {c.discipline_rating}</div>
                  <div className="text-xs text-gray-400 font-mono mt-1 select-all bg-gray-50 p-1 rounded inline-block">
                    ID: {c.id}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Work Items Section */}
      <div className="bg-white p-4 rounded shadow">
        <h2 className="text-xl font-semibold mb-3">All Work Items</h2>
        {workItems.length === 0 ? (
          <p className="text-gray-500">No work items found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-2">Work Type</th>
                  <th className="p-2">Plan</th>
                  <th className="p-2">Status</th>
                  <th className="p-2">ID (for Analysis)</th>
                </tr>
              </thead>
              <tbody>
                {workItems.map((w) => (
                  <tr key={w.id} className="border-t hover:bg-gray-50">
                    <td className="p-2 font-medium">{w.work_type_name}</td>
                    <td className="p-2">{w.planned_volume} {w.unit}</td>
                    <td className="p-2">
                      <span className={`px-2 py-1 rounded text-xs ${w.status === 'Planned' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100'}`}>
                        {w.status}
                      </span>
                    </td>
                    <td className="p-2 font-mono text-gray-500 select-all">{w.id}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
