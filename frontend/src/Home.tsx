import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { BookOpen, Users, Briefcase } from "lucide-react";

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
  status: string;
  planned_volume: number;
  unit: string;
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
          axios.get("/projects"),
          axios.get("/contractors"),
          axios.get("/work-items")
        ]);
        setProjects(pRes.data);
        setContractors(cRes.data);
        setWorkItems(wRes.data);
      } catch (err) {
        console.error("Failed to fetch data", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="p-8">Loading dashboard...</div>;

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Construction Control Dashboard</h1>
        <p className="text-gray-600">Overview of all active projects and resources</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Projects Card */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-4 text-indigo-600">
            <BookOpen size={24} />
            <h2 className="text-xl font-semibold">Projects</h2>
          </div>
          <div className="text-4xl font-bold text-gray-800 mb-2">{projects.length}</div>
          <ul className="space-y-2">
            {projects.slice(0, 5).map(p => (
              <li key={p.id} className="text-sm text-gray-600 border-b pb-1 last:border-0">
                {p.name}
              </li>
            ))}
          </ul>
        </div>

        {/* Contractors Card */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-4 text-green-600">
            <Users size={24} />
            <h2 className="text-xl font-semibold">Contractors</h2>
          </div>
          <div className="text-4xl font-bold text-gray-800 mb-2">{contractors.length}</div>
           <ul className="space-y-2">
            {contractors.slice(0, 5).map(c => (
              <li key={c.id} className="text-sm text-gray-600 border-b pb-1 last:border-0 flex justify-between">
                <span>{c.name}</span>
                <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded">{c.discipline_rating}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Work Items Card */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-4 text-blue-600">
            <Briefcase size={24} />
            <h2 className="text-xl font-semibold">Work Items</h2>
          </div>
          <div className="text-4xl font-bold text-gray-800 mb-2">{workItems.length}</div>
           <ul className="space-y-2">
            {workItems.slice(0, 5).map(w => (
              <li key={w.id} className="text-sm text-gray-600 border-b pb-1 last:border-0">
                <div className="flex justify-between">
                  <span>{w.work_type_name}</span>
                  <span className={`text-xs px-2 py-0.5 rounded ${w.status === 'Planned' ? 'bg-gray-100' : 'bg-blue-100'}`}>
                    {w.status}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
            <div className="flex gap-4">
                <Link to="/contractor" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Go to Contractor View</Link>
                <Link to="/manager" className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">Go to Manager Dashboard</Link>
            </div>
        </div>

    </div>
  );
};

export default Home;
