import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

// In a real app, these would be in a shared types file
interface Project {
  id: string;
  name: string;
}

interface Contractor {
  id: string;
  name: string;
}

interface WorkItem {
  id: string;
  work_type_name: string;
  planned_volume: number;
  unit: string;
  status: string;
  project_id: string;
  contractor_id: string;
}

const API_URL = ""; // Proxy handles this

const Home = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [contractors, setContractors] = useState<Contractor[]>([]);
  const [workItems, setWorkItems] = useState<WorkItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError("Failed to load data");
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="p-4">Loading dashboard...</div>;
  if (error) return <div className="p-4 text-red-600">{error}</div>;

  return (
    <div className="p-4 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Construction Control Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Projects Section */}
        <div className="bg-white p-4 rounded shadow border">
          <h2 className="text-xl font-semibold mb-4 border-b pb-2">Projects</h2>
          {projects.length === 0 ? (
            <p className="text-gray-500">No projects found.</p>
          ) : (
            <ul className="space-y-2">
              {projects.map((p) => (
                <li key={p.id} className="p-2 bg-gray-50 rounded">
                  <span className="font-medium">{p.name}</span>
                  <div className="text-xs text-gray-400">{p.id}</div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Contractors Section */}
        <div className="bg-white p-4 rounded shadow border">
          <h2 className="text-xl font-semibold mb-4 border-b pb-2">Contractors</h2>
           {contractors.length === 0 ? (
            <p className="text-gray-500">No contractors found.</p>
          ) : (
            <ul className="space-y-2">
              {contractors.map((c) => (
                <li key={c.id} className="p-2 bg-gray-50 rounded">
                  <span className="font-medium">{c.name}</span>
                  <div className="text-xs text-gray-400">{c.id}</div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Work Items Section */}
        <div className="bg-white p-4 rounded shadow border">
          <h2 className="text-xl font-semibold mb-4 border-b pb-2">Work Items</h2>
           {workItems.length === 0 ? (
            <p className="text-gray-500">No work items found.</p>
          ) : (
            <ul className="space-y-2">
              {workItems.map((w) => (
                <li key={w.id} className="p-2 bg-gray-50 rounded">
                  <div className="font-medium">{w.work_type_name}</div>
                  <div className="text-sm text-gray-600">
                    {w.planned_volume} {w.unit} - {w.status}
                  </div>
                  <div className="text-xs text-gray-400">{w.id}</div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="mt-8 p-4 bg-blue-50 rounded border border-blue-100">
        <h3 className="font-bold text-blue-800 mb-2">Quick Navigation</h3>
        <p className="mb-2">Copy IDs above to use in specific views:</p>
        <div className="flex gap-4">
             <Link to="/contractor" className="text-blue-600 underline">Contractor Portal</Link>
             <Link to="/manager" className="text-blue-600 underline">Manager Dashboard</Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
