import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { Building2, Users, HardHat, BarChart3 } from "lucide-react";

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

const Home = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [contractors, setContractors] = useState<Contractor[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [projectsRes, contractorsRes] = await Promise.all([
          axios.get(`${API_URL}/projects`),
          axios.get(`${API_URL}/contractors`),
        ]);
        setProjects(projectsRes.data);
        setContractors(contractorsRes.data);
      } catch (err) {
        console.error("Failed to fetch data", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="p-8 text-center">Loading dashboard...</div>;

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-gray-900">Construction Control Platform</h1>
        <p className="text-gray-500">Monitor projects, track progress, and manage contractors.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Projects Section */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-4">
            <Building2 className="text-blue-600" />
            <h2 className="text-xl font-semibold">Active Projects</h2>
          </div>
          {projects.length === 0 ? (
            <p className="text-gray-400 italic">No projects found.</p>
          ) : (
            <ul className="space-y-3">
              {projects.map((p) => (
                <li key={p.id} className="p-3 bg-gray-50 rounded-lg flex justify-between items-center group hover:bg-blue-50 transition-colors">
                  <div>
                    <div className="font-medium">{p.name}</div>
                    <div className="text-sm text-gray-500">{p.address}</div>
                  </div>
                  <Link
                    to="/manager"
                    className="text-sm bg-white text-blue-600 px-3 py-1 rounded border shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    Manage
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Contractors Section */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-4">
            <Users className="text-green-600" />
            <h2 className="text-xl font-semibold">Contractors</h2>
          </div>
          {contractors.length === 0 ? (
            <p className="text-gray-400 italic">No contractors found.</p>
          ) : (
            <ul className="space-y-3">
              {contractors.map((c) => (
                <li key={c.id} className="p-3 bg-gray-50 rounded-lg group hover:bg-green-50 transition-colors">
                  <div className="flex justify-between items-start">
                    <div className="font-medium">{c.name}</div>
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded-full">
                      Rating: {c.discipline_rating}
                    </span>
                  </div>
                  <div className="mt-2 text-xs text-gray-400 font-mono bg-white p-1 rounded border truncate">
                    ID: {c.id}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 gap-4">
        <Link to="/contractor" className="flex items-center gap-4 p-4 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl shadow-md hover:shadow-lg transition-shadow">
          <div className="p-3 bg-white/20 rounded-lg">
            <HardHat size={24} />
          </div>
          <div>
            <div className="font-bold text-lg">Contractor Portal</div>
            <div className="text-blue-100 text-sm">Submit daily reports and photos</div>
          </div>
        </Link>

        <Link to="/manager" className="flex items-center gap-4 p-4 bg-gradient-to-br from-indigo-500 to-indigo-600 text-white rounded-xl shadow-md hover:shadow-lg transition-shadow">
          <div className="p-3 bg-white/20 rounded-lg">
            <BarChart3 size={24} />
          </div>
          <div>
            <div className="font-bold text-lg">Manager Dashboard</div>
            <div className="text-indigo-100 text-sm">Analyze progress and deviations</div>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Home;
