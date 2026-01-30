import { useState, useEffect } from "react";
import axios from "axios";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const API_URL = "";

interface WorkItem {
  id: string;
  work_type_name: string;
  planned_volume: number;
  unit: string;
}

interface Analysis {
  planned_cumulative: number;
  actual_cumulative: number;
  deviation_volume: number;
  deviation_percent: number;
  status: string;
  completion_percent: number;
}

const ManagerDashboard = () => {
  const [workItemId, setWorkItemId] = useState("");
  const [workItems, setWorkItems] = useState<WorkItem[]>([]);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchWorkItems = async () => {
      try {
        const res = await axios.get(`${API_URL}/work-items`);
        setWorkItems(res.data);
      } catch (err) {
        console.error("Failed to fetch work items", err);
      }
    };
    fetchWorkItems();
  }, []);

  const fetchAnalysis = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_URL}/work-items/${workItemId}/analysis`);
      setAnalysis(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  return (
    <div className="p-4 max-w-2xl mx-auto">
      <h1 className="text-xl font-bold mb-4">Manager Dashboard</h1>

      <div className="mb-6 flex gap-2">
        <select
          className="border p-2 rounded flex-1"
          value={workItemId}
          onChange={(e) => setWorkItemId(e.target.value)}
        >
          <option value="">Select Work Item...</option>
          {workItems.map((wi) => (
            <option key={wi.id} value={wi.id}>
              {wi.work_type_name} ({wi.planned_volume} {wi.unit})
            </option>
          ))}
        </select>
        <button
          onClick={fetchAnalysis}
          className="bg-indigo-600 text-white px-4 py-2 rounded"
        >
          Analyze
        </button>
      </div>

      {loading && <div>Loading...</div>}

      {analysis && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-white border rounded shadow-sm">
              <div className="text-sm text-gray-500">Status</div>
              <div className={`text-2xl font-bold ${analysis.status === 'Behind' ? 'text-red-600' : 'text-green-600'}`}>
                {analysis.status}
              </div>
            </div>
            <div className="p-4 bg-white border rounded shadow-sm">
              <div className="text-sm text-gray-500">Completion</div>
              <div className="text-2xl font-bold text-gray-800">
                {analysis.completion_percent}%
              </div>
            </div>
            <div className="p-4 bg-white border rounded shadow-sm">
              <div className="text-sm text-gray-500">Plan (Cumul)</div>
              <div className="text-xl font-semibold">{analysis.planned_cumulative}</div>
            </div>
            <div className="p-4 bg-white border rounded shadow-sm">
              <div className="text-sm text-gray-500">Fact (Cumul)</div>
              <div className="text-xl font-semibold">{analysis.actual_cumulative}</div>
            </div>
          </div>

          <div className="p-4 bg-red-50 border border-red-100 rounded">
            <h3 className="font-semibold text-red-800">Risk Assessment</h3>
            <p>Deviation: {analysis.deviation_volume} ({analysis.deviation_percent}%)</p>
          </div>

          <div className="h-64 bg-white border rounded p-4">
             <h3 className="font-semibold mb-2">Plan vs Fact Progress</h3>
             <ResponsiveContainer width="100%" height="100%">
               <LineChart data={[{ name: 'Start', plan: 0, fact: 0 }, { name: 'Current', plan: analysis.planned_cumulative, fact: analysis.actual_cumulative }]}>
                 <CartesianGrid strokeDasharray="3 3" />
                 <XAxis dataKey="name" />
                 <YAxis />
                 <Tooltip />
                 <Legend />
                 <Line type="monotone" dataKey="plan" stroke="#8884d8" name="Planned Volume" />
                 <Line type="monotone" dataKey="fact" stroke="#82ca9d" name="Actual Volume" />
               </LineChart>
             </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManagerDashboard;
