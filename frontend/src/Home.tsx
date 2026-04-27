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
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [projectsRes, contractorsRes, workItemsRes] = await Promise.all([
        axios.get(`${API_URL}/projects`),
        axios.get(`${API_URL}/contractors`),
        axios.get(`${API_URL}/work-items`),
      ]);
      setProjects(projectsRes.data);
      setContractors(contractorsRes.data);
      setWorkItems(workItemsRes.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="p-4 max-w-6xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold mb-4">Construction Dashboard</h1>
      {loading && <div>Loading data...</div>}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-4 border rounded shadow-sm">
          <h2 className="text-xl font-semibold mb-2">Projects</h2>
          <ul className="space-y-2">
            {projects.map((p) => (
              <li key={p.id} className="p-2 border rounded">
                <div className="font-medium">{p.name}</div>
                <div className="text-sm text-gray-500">ID: {p.id}</div>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white p-4 border rounded shadow-sm">
          <h2 className="text-xl font-semibold mb-2">Contractors</h2>
          <ul className="space-y-2">
            {contractors.map((c) => (
              <li key={c.id} className="p-2 border rounded">
                <div className="font-medium">{c.name}</div>
                <div className="text-sm text-gray-500">ID: {c.id}</div>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white p-4 border rounded shadow-sm">
          <h2 className="text-xl font-semibold mb-2">Work Items</h2>
          <ul className="space-y-2">
            {workItems.map((w) => (
              <li key={w.id} className="p-2 border rounded">
                <div className="font-medium">{w.work_type_name}</div>
                <div className="text-sm text-gray-500">ID: {w.id}</div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Home;
