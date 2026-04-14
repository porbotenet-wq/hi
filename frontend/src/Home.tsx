import { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "";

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
        setLoading(true);
        const [projectsRes, contractorsRes, workItemsRes] = await Promise.all([
          axios.get(`${API_URL}/projects`),
          axios.get(`${API_URL}/contractors`),
          axios.get(`${API_URL}/work-items`)
        ]);
        setProjects(projectsRes.data);
        setContractors(contractorsRes.data);
        setWorkItems(workItemsRes.data);
      } catch (err) {
        console.error("Failed to fetch dashboard data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="p-4 max-w-4xl mx-auto space-y-8">
      <h1 className="text-2xl font-bold">Construction Control Dashboard</h1>

      {loading ? (
        <div>Loading dashboard data...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Projects Section */}
          <div className="border p-4 rounded shadow-sm bg-white">
            <h2 className="text-xl font-semibold mb-4 border-b pb-2">Projects</h2>
            {projects.length === 0 ? (
              <p className="text-gray-500">No projects found.</p>
            ) : (
              <ul className="space-y-3">
                {projects.map((p) => (
                  <li key={p.id} className="p-3 bg-gray-50 rounded">
                    <div className="font-medium text-lg">{p.name}</div>
                    {p.address && <div className="text-sm text-gray-600">{p.address}</div>}
                    <div className="text-xs text-gray-400 mt-1">ID: {p.id}</div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Contractors Section */}
          <div className="border p-4 rounded shadow-sm bg-white">
            <h2 className="text-xl font-semibold mb-4 border-b pb-2">Contractors</h2>
            {contractors.length === 0 ? (
              <p className="text-gray-500">No contractors found.</p>
            ) : (
              <ul className="space-y-3">
                {contractors.map((c) => (
                  <li key={c.id} className="p-3 bg-gray-50 rounded">
                    <div className="font-medium text-lg">{c.name}</div>
                    <div className="text-sm text-gray-600">Rating: {c.discipline_rating}</div>
                    <div className="text-xs text-gray-400 mt-1">ID: {c.id}</div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Work Items Section */}
          <div className="border p-4 rounded shadow-sm bg-white">
            <h2 className="text-xl font-semibold mb-4 border-b pb-2">Work Items</h2>
            {workItems.length === 0 ? (
              <p className="text-gray-500">No work items found.</p>
            ) : (
              <ul className="space-y-3">
                {workItems.map((w) => (
                  <li key={w.id} className="p-3 bg-gray-50 rounded">
                    <div className="font-medium text-lg">{w.work_type_name}</div>
                    <div className="text-sm text-gray-600">
                      Plan: {w.planned_volume} {w.unit} | Status: {w.status}
                    </div>
                    <div className="text-xs text-gray-400 mt-1">ID: {w.id}</div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;