import React, { useEffect, useState } from 'react';
import { api } from '../api';
import type { Contractor, WorkItem } from '../types';

const Contractors: React.FC = () => {
  const [contractors, setContractors] = useState<Contractor[]>([]);
  const [selectedContractor, setSelectedContractor] = useState<Contractor | null>(null);
  const [works, setWorks] = useState<WorkItem[]>([]);

  useEffect(() => {
    fetchContractors();
  }, []);

  const fetchContractors = async () => {
    try {
        const res = await api.get<Contractor[]>('/contractors');
        setContractors(res.data);
    } catch (error) {
        console.error("Failed to fetch contractors", error);
    }
  };

  const fetchWorks = async (contractorId: string) => {
      try {
          const res = await api.get<WorkItem[]>(`/contractors/${contractorId}/works`);
          setWorks(res.data);
      } catch (error) {
          console.error("Failed to fetch works", error);
      }
  }

  const handleSelectContractor = (c: Contractor) => {
      setSelectedContractor(c);
      fetchWorks(c.id);
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Contractors</h2>

      <div className="flex flex-col md:flex-row gap-6">
          <div className="w-full md:w-1/3 bg-white rounded-lg shadow p-4">
              <h3 className="font-semibold text-lg mb-4">List</h3>
              <ul>
                  {contractors.map(c => (
                      <li key={c.id}
                          onClick={() => handleSelectContractor(c)}
                          className={`p-3 cursor-pointer rounded mb-2 ${selectedContractor?.id === c.id ? 'bg-blue-50 border-l-4 border-blue-500' : 'hover:bg-gray-50'}`}>
                          <div className="font-medium">{c.name}</div>
                          <div className="text-sm text-gray-500">Rating: {c.discipline_rating}</div>
                      </li>
                  ))}
                  {contractors.length === 0 && <p className="text-gray-400 text-sm">No contractors found.</p>}
              </ul>
          </div>

          <div className="w-full md:w-2/3 bg-white rounded-lg shadow p-6">
              {selectedContractor ? (
                  <>
                    <h3 className="font-semibold text-lg mb-4">Work Items: {selectedContractor.name}</h3>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Work Type</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Volume</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dates</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {works.map(w => (
                                    <tr key={w.id}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{w.work_type_name}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{w.planned_volume} {w.unit}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{w.start_date} - {w.end_date}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${w.status === 'In Progress' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                                {w.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                                {works.length === 0 && (
                                    <tr>
                                        <td colSpan={4} className="px-6 py-4 text-center text-gray-500">No work items assigned.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                  </>
              ) : (
                  <div className="text-center text-gray-500 py-10">Select a contractor to view details</div>
              )}
          </div>
      </div>
    </div>
  );
};

export default Contractors;
