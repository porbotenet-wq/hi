import { useState } from "react";
import type { FormEvent } from "react";
import axios from "axios";

// API Base URL
const API_URL = ""; // Proxy handles this in dev

interface WorkItem {
  id: string;
  work_type_name: string;
  planned_volume: number;
  unit: string;
  status: string;
}

const ContractorView = () => {
  const [contractorId, setContractorId] = useState("");
  const [works, setWorks] = useState<WorkItem[]>([]);
  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);
  const [volume, setVolume] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const fetchWorks = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_URL}/contractors/${contractorId}/works`);
      setWorks(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const submitReport = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedWork) return;

    try {
      await axios.post(`${API_URL}/reports`, {
        work_item_id: selectedWork.id,
        date: new Date().toISOString().split("T")[0],
        volume: parseFloat(volume),
        photo_url: photoUrl,
        comment: "Mobile submission",
      });
      setMessage("Report submitted successfully!");
      setVolume("");
      setPhotoUrl("");
      setSelectedWork(null);
    } catch (err) {
      console.error(err);
      setMessage("Error submitting report.");
    }
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-4">Contractor Portal</h1>

      {!works.length && (
        <div className="mb-4">
          <label className="block mb-2 text-sm font-medium">Contractor ID</label>
          <div className="flex gap-2">
            <input
              type="text"
              className="border p-2 rounded w-full"
              value={contractorId}
              onChange={(e) => setContractorId(e.target.value)}
              placeholder="Enter ID..."
            />
            <button
              onClick={fetchWorks}
              className="bg-blue-600 text-white px-4 py-2 rounded"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </div>
        </div>
      )}

      {works.length > 0 && !selectedWork && (
        <div>
          <h2 className="text-lg font-semibold mb-2">My Tasks</h2>
          <ul className="space-y-2">
            {works.map((w) => (
              <li
                key={w.id}
                onClick={() => setSelectedWork(w)}
                className="border p-3 rounded shadow-sm hover:bg-gray-50 cursor-pointer"
              >
                <div className="font-medium">{w.work_type_name}</div>
                <div className="text-sm text-gray-500">
                  Plan: {w.planned_volume} {w.unit}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {selectedWork && (
        <form onSubmit={submitReport} className="space-y-4">
          <button
            type="button"
            onClick={() => setSelectedWork(null)}
            className="text-sm text-blue-600 underline"
          >
            &larr; Back
          </button>
          <div className="p-3 bg-gray-100 rounded">
            <strong>{selectedWork.work_type_name}</strong>
          </div>

          <div>
            <label className="block text-sm font-medium">Fact Volume ({selectedWork.unit})</label>
            <input
              type="number"
              className="border p-2 rounded w-full"
              value={volume}
              onChange={(e) => setVolume(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Photo URL</label>
            <input
              type="text"
              className="border p-2 rounded w-full"
              value={photoUrl}
              onChange={(e) => setPhotoUrl(e.target.value)}
              placeholder="http://..."
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 text-white p-3 rounded font-bold"
          >
            Submit Report
          </button>
        </form>
      )}

      {message && <div className="mt-4 p-2 bg-yellow-100">{message}</div>}
    </div>
  );
};

export default ContractorView;
