import { useState, useEffect } from "react";
import axios from "axios";
import { Building, Users, FileText } from "lucide-react";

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

export default function Home() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [contractors, setContractors] = useState<Contractor[]>([]);
  const [workItems, setWorkItems] = useState<WorkItem[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [projectsRes, contractorsRes, workItemsRes] = await Promise.all([
          axios.get(`${API_URL}/projects`),
          axios.get(`${API_URL}/contractors`),
          axios.get(`${API_URL}/work-items`),
        ]);
        setProjects(projectsRes.data);
        setContractors(contractorsRes.data);
        setWorkItems(workItemsRes.data);
      } catch (err) {
        console.error("Error fetching data:", err);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Construction Control Platform Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-4 rounded shadow">
          <div className="flex items-center gap-2 mb-4 text-blue-600">
            <Building className="w-6 h-6" />
            <h2 className="text-xl font-semibold">Projects</h2>
          </div>
          <ul className="space-y-2">
            {projects.map((project) => (
              <li key={project.id} className="border-b pb-2">
                <div className="font-medium">{project.name}</div>
                {project.address && <div className="text-sm text-gray-500">{project.address}</div>}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <div className="flex items-center gap-2 mb-4 text-green-600">
            <Users className="w-6 h-6" />
            <h2 className="text-xl font-semibold">Contractors</h2>
          </div>
          <ul className="space-y-2">
            {contractors.map((contractor) => (
              <li key={contractor.id} className="border-b pb-2">
                <div className="font-medium">{contractor.name}</div>
                <div className="text-sm text-gray-500">Rating: {contractor.discipline_rating}</div>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <div className="flex items-center gap-2 mb-4 text-purple-600">
            <FileText className="w-6 h-6" />
            <h2 className="text-xl font-semibold">Work Items</h2>
          </div>
          <ul className="space-y-2">
            {workItems.map((workItem) => (
              <li key={workItem.id} className="border-b pb-2">
                <div className="font-medium">{workItem.work_type_name}</div>
                <div className="text-sm text-gray-500">Status: {workItem.status}</div>
                <div className="text-sm text-gray-500">Volume: {workItem.planned_volume} {workItem.unit}</div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
