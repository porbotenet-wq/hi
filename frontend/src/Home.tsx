import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { HardHat, ClipboardList } from 'lucide-react';

interface WorkItem {
  id: string;
  work_type_name: string;
  status: string;
  planned_volume: number;
  unit: string;
}

interface Contractor {
  id: string;
  name: string;
  discipline_rating: number;
}

const Home = () => {
  const [workItems, setWorkItems] = useState<WorkItem[]>([]);
  const [contractors, setContractors] = useState<Contractor[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [wRes, cRes] = await Promise.all([
          axios.get('/work-items'),
          axios.get('/contractors')
        ]);
        setWorkItems(wRes.data);
        setContractors(cRes.data);
      } catch (err) {
        console.error("Failed to fetch data", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="p-8 text-center text-gray-500">Loading dashboard...</div>;

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Construction Control Platform</h1>
        <p className="text-gray-600">Select a role to continue</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Work Items / Manager Section */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b">
            <div className="p-2 bg-blue-100 rounded-lg">
              <ClipboardList className="text-blue-600 w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Manager Dashboard</h2>
              <p className="text-sm text-gray-500">Track progress & analytics</p>
            </div>
          </div>
          <div className="space-y-4">
            {workItems.map(w => (
              <div key={w.id} className="group p-4 border rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <div className="font-semibold text-gray-900">{w.work_type_name}</div>
                  <span className={`text-xs px-2 py-1 rounded font-medium ${w.status === 'Behind' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                    {w.status}
                  </span>
                </div>
                <div className="text-sm text-gray-500 mb-2">
                   Plan: {w.planned_volume} {w.unit}
                </div>
                <div className="text-xs text-gray-400 font-mono bg-white p-2 rounded border mb-3 select-all truncate">
                  {w.id}
                </div>
                <Link
                  to="/manager"
                  className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800"
                >
                  Open Dashboard &rarr;
                </Link>
              </div>
            ))}
            {workItems.length === 0 && (
              <div className="text-center py-8 text-gray-400">No active work items</div>
            )}
          </div>
        </div>

        {/* Contractors Section */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b">
            <div className="p-2 bg-orange-100 rounded-lg">
              <HardHat className="text-orange-600 w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Contractor Portal</h2>
              <p className="text-sm text-gray-500">Submit daily reports</p>
            </div>
          </div>
          <div className="space-y-4">
            {contractors.map(c => (
              <div key={c.id} className="group p-4 border rounded-lg hover:border-orange-300 hover:bg-orange-50 transition-colors">
                 <div className="flex justify-between items-start mb-2">
                  <div className="font-semibold text-gray-900">{c.name}</div>
                  <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded font-medium">Rating: {c.discipline_rating}</span>
                </div>
                <div className="text-xs text-gray-400 font-mono bg-white p-2 rounded border mb-3 select-all truncate">
                  {c.id}
                </div>
                <Link
                  to="/contractor"
                  className="inline-flex items-center text-sm font-medium text-orange-600 hover:text-orange-800"
                >
                  Enter Portal &rarr;
                </Link>
              </div>
            ))}
            {contractors.length === 0 && (
              <div className="text-center py-8 text-gray-400">No contractors registered</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
