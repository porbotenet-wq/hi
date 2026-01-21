import { useEffect, useState } from 'react';
import axios from 'axios';

interface Project {
  id: string;
  name: string;
}

interface Contractor {
  id: string;
  name: string;
}

const Home = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [contractors, setContractors] = useState<Contractor[]>([]);

  useEffect(() => {
    // API_URL is handled by Vite proxy
    axios.get('/projects').then(res => setProjects(res.data)).catch(console.error);
    axios.get('/contractors').then(res => setContractors(res.data)).catch(console.error);
  }, []);

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Construction Control Platform</h1>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded shadow border">
          <h2 className="text-xl font-semibold mb-4 text-blue-800">Projects</h2>
          <p className="mb-4 text-sm text-gray-600">
            Active construction projects.
          </p>
          {projects.length === 0 ? <p className="text-gray-500 italic">No projects found. Run seed script.</p> : (
            <ul className="space-y-2">
              {projects.map(p => (
                <li key={p.id} className="border-b pb-2">
                  <div className="font-medium">{p.name}</div>
                  <div className="text-xs text-gray-500">ID: <span className="font-mono bg-gray-100 p-1 rounded select-all">{p.id}</span></div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="bg-white p-6 rounded shadow border">
          <h2 className="text-xl font-semibold mb-4 text-green-800">Contractors</h2>
          <p className="mb-4 text-sm text-gray-600">
            Registered contractors. Use ID to login.
          </p>
          {contractors.length === 0 ? <p className="text-gray-500 italic">No contractors found. Run seed script.</p> : (
            <ul className="space-y-2">
              {contractors.map(c => (
                <li key={c.id} className="border-b pb-2">
                  <div className="font-medium">{c.name}</div>
                  <div className="text-xs text-gray-500">ID: <span className="font-mono bg-gray-100 p-1 rounded select-all">{c.id}</span></div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded text-sm text-yellow-800">
          <strong>How to use:</strong>
          <ol className="list-decimal ml-5 mt-2 space-y-1">
              <li>Copy a <strong>Contractor ID</strong> from the list above.</li>
              <li>Go to <strong>Contractor (Mobile)</strong> tab.</li>
              <li>Login and see assigned Work Items.</li>
              <li>Submit a report (Fact Volume).</li>
              <li>Copy the <strong>Work Item ID</strong> (or remember it).</li>
              <li>Go to <strong>Manager (Dash)</strong> tab.</li>
              <li>Enter the Work Item ID to analyze progress.</li>
          </ol>
      </div>
    </div>
  );
};

export default Home;
