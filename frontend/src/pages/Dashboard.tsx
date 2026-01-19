import React, { useEffect, useState } from 'react';
import { api } from '../api';
import type { Project } from '../types';

const Dashboard: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await api.get<Project[]>('/projects');
      setProjects(res.data);
    } catch (error) {
      console.error("Failed to fetch projects", error);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Manager Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {projects.map(project => (
          <div key={project.id} className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow">
             <h3 className="text-xl font-semibold mb-2">{project.name}</h3>
             <p className="text-gray-600 mb-4">{project.address}</p>
             <button className="text-blue-600 hover:text-blue-800 font-medium">View Details &rarr;</button>
          </div>
        ))}
        {projects.length === 0 && (
           <p className="text-gray-500">No projects found.</p>
        )}
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-xl font-semibold mb-4">Construction Progress Overview</h3>
        <p className="text-gray-500">Select a project to view detailed analytics (Not implemented in this overview).</p>
      </div>
    </div>
  );
};

export default Dashboard;
