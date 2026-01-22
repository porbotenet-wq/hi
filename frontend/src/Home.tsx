import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { Building2, Users } from 'lucide-react';

interface Project {
  id: string;
  name: string;
  address: string;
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
            axios.get('/projects'),
            axios.get('/contractors')
        ]);
        setProjects(projectsRes.data);
        setContractors(contractorsRes.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="p-8 text-center text-gray-500">Loading platform data...</div>;

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-12">
      <section className="text-center space-y-6">
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Construction Control Platform</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Streamline your project management, track contractor performance, and analyze work items in real-time.
        </p>
        <div className="flex justify-center gap-6">
           <Link to="/contractor" className="px-8 py-4 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition shadow-lg hover:shadow-xl">
             Contractor Portal
           </Link>
           <Link to="/manager" className="px-8 py-4 bg-indigo-600 text-white rounded-lg font-bold hover:bg-indigo-700 transition shadow-lg hover:shadow-xl">
             Manager Dashboard
           </Link>
        </div>
      </section>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3 text-gray-800">
            <Building2 className="w-6 h-6 text-blue-500" />
            Active Projects
          </h2>
          {projects.length === 0 ? (
            <p className="text-gray-500 italic">No projects found in the system.</p>
          ) : (
            <ul className="space-y-4">
              {projects.map(p => (
                <li key={p.id} className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                  <div className="font-bold text-lg text-gray-900">{p.name}</div>
                  <div className="text-gray-500">{p.address}</div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3 text-gray-800">
            <Users className="w-6 h-6 text-indigo-500" />
            Contractors
          </h2>
           {contractors.length === 0 ? (
            <p className="text-gray-500 italic">No contractors found in the system.</p>
          ) : (
            <ul className="space-y-4">
              {contractors.map(c => (
                <li key={c.id} className="p-4 bg-gray-50 rounded-lg border border-gray-100 flex justify-between items-center">
                  <span className="font-bold text-lg text-gray-900">{c.name}</span>
                  <span className="flex items-center gap-1 text-sm font-medium bg-blue-50 text-blue-700 px-3 py-1 rounded-full border border-blue-100">
                    Rating: {c.discipline_rating}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
