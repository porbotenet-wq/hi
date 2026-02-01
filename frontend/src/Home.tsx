import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const API_URL = ""; // Proxy handles this

interface Project {
  id: string;
  name: string;
  address?: string;
}

interface Contractor {
  id: string;
  name: string;
}

interface WorkItem {
  id: string;
  work_type_name: string;
  project_id: string;
  contractor_id: string;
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
          axios.get(`${API_URL}/work-items`)
        ]);
        setProjects(pRes.data);
        setContractors(cRes.data);
        setWorkItems(wRes.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="p-8">Loading dashboard...</div>;

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">Construction Control Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Projects Section */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4 text-blue-700">Active Projects</h2>
          {projects.length === 0 ? (
            <p className="text-gray-500">No projects found.</p>
          ) : (
            <ul className="space-y-3">
              {projects.map(p => (
                <li key={p.id} className="border-b pb-2">
                  <div className="font-medium">{p.name}</div>
                  <div className="text-sm text-gray-500">{p.address}</div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Contractors Section */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4 text-green-700">Contractors</h2>
          {contractors.length === 0 ? (
             <p className="text-gray-500">No contractors found.</p>
          ) : (
            <ul className="space-y-3">
              {contractors.map(c => (
                <li key={c.id} className="flex justify-between items-center border-b pb-2">
                  <span>{c.name}</span>
                  <span className="text-xs font-mono bg-gray-100 p-1 rounded select-all">{c.id.slice(0, 8)}...</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Work Items Section */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4 text-purple-700">Work Items (Manager)</h2>
          {workItems.length === 0 ? (
            <p className="text-gray-500">No work items found.</p>
          ) : (
            <ul className="space-y-3">
              {workItems.map(w => (
                <li key={w.id} className="border-b pb-2">
                  <div className="font-medium">{w.work_type_name}</div>
                  <div className="text-xs text-gray-500 mb-1">Status: {w.status}</div>
                  <Link
                    to="/manager"
                    className="text-sm text-purple-600 hover:underline"
                  >
                    Manage ID: <span className="font-mono text-gray-700">{w.id.slice(0,8)}...</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="mt-8 p-4 bg-gray-50 border rounded text-sm text-gray-600">
        <p><strong>Tip:</strong> Copy the IDs from above to use in the Contractor Portal or Manager Dashboard.</p>
      </div>
    </div>
  );
};

export default Home;
