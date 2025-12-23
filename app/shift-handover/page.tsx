'use client';

import MainLayout from '@/components/Layout/MainLayout';
import { Plus, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { useState } from 'react';

const handoverEntries = [
  {
    id: 1,
    date: '2024-01-15',
    outgoingShift: 'Shift A',
    incomingShift: 'Shift B',
    outgoingOperator: 'John Doe',
    incomingOperator: 'Mike Johnson',
    status: 'completed',
    completedAt: '2024-01-15 08:00',
  },
  {
    id: 2,
    date: '2024-01-15',
    outgoingShift: 'Shift B',
    incomingShift: 'Shift C',
    outgoingOperator: 'Mike Johnson',
    incomingOperator: 'Sarah Williams',
    status: 'pending',
    completedAt: null,
  },
];

const checklistItems = [
  'Furnace temperature within range',
  'All safety equipment in place',
  'Production logs updated',
  'No active alerts',
  'Maintenance issues reported',
  'Raw materials inventory checked',
  'Equipment status verified',
];

export default function ShiftHandoverPage() {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    outgoingShift: 'Shift A',
    incomingShift: 'Shift B',
    outgoingOperator: '',
    incomingOperator: '',
    checklist: checklistItems.reduce((acc, item) => ({ ...acc, [item]: false }), {} as Record<string, boolean>),
    notes: '',
    issues: '',
  });

  const handleChecklistChange = (item: string) => {
    setFormData({
      ...formData,
      checklist: {
        ...formData.checklist,
        [item]: !formData.checklist[item],
      },
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Handover submitted:', formData);
    setShowForm(false);
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Shift Handover</h1>
            <p className="text-slate-800 mt-1">Manage shift transitions and handover procedures</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 shadow-sm hover:shadow-md transition-all font-semibold"
          >
            <Plus size={20} />
            New Handover
          </button>
        </div>

        {/* Handover Form */}
        {showForm && (
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">Create Shift Handover</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-1">
                    Date
                  </label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-1">
                    Outgoing Shift
                  </label>
                  <select
                    value={formData.outgoingShift}
                    onChange={(e) => setFormData({ ...formData, outgoingShift: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option>Shift A</option>
                    <option>Shift B</option>
                    <option>Shift C</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-1">
                    Incoming Shift
                  </label>
                  <select
                    value={formData.incomingShift}
                    onChange={(e) => setFormData({ ...formData, incomingShift: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option>Shift A</option>
                    <option>Shift B</option>
                    <option>Shift C</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-1">
                    Outgoing Operator
                  </label>
                  <input
                    type="text"
                    value={formData.outgoingOperator}
                    onChange={(e) => setFormData({ ...formData, outgoingOperator: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-1">
                    Incoming Operator
                  </label>
                  <input
                    type="text"
                    value={formData.incomingOperator}
                    onChange={(e) => setFormData({ ...formData, incomingOperator: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>

              {/* Checklist */}
              <div>
                <label className="block text-sm font-medium text-gray-800 mb-3">
                  Handover Checklist
                </label>
                <div className="space-y-2 bg-gray-50 p-4 rounded-lg">
                  {checklistItems.map((item) => (
                    <label
                      key={item}
                      className="flex items-center gap-3 cursor-pointer hover:bg-white p-2 rounded"
                    >
                      <input
                        type="checkbox"
                        checked={formData.checklist[item]}
                        onChange={() => handleChecklistChange(item)}
                        className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-800">{item}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-800 mb-1">
                  Issues/Concerns
                </label>
                <textarea
                  value={formData.issues}
                  onChange={(e) => setFormData({ ...formData, issues: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Report any issues or concerns for the incoming shift..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-800 mb-1">
                  Additional Notes
                </label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Any additional information..."
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="submit"
                  className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 shadow-sm hover:shadow-md transition-all font-semibold"
                >
                  Complete Handover
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-6 py-2 bg-slate-100 text-slate-800 rounded-lg hover:bg-slate-200 transition-all font-semibold"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Handover History */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-200">
            <h2 className="text-xl font-semibold text-slate-900">Handover History</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-900 text-white border-b border-slate-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">
                    Outgoing
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">
                    Incoming
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">
                    Operators
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">
                    Completed At
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {handoverEntries.map((entry) => (
                  <tr key={entry.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {entry.date}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {entry.outgoingShift}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {entry.incomingShift}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      <div>
                        <div className="font-medium">{entry.outgoingOperator}</div>
                        <div className="text-gray-800 text-xs">→ {entry.incomingOperator}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {entry.status === 'completed' ? (
                        <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium bg-emerald-100 text-emerald-700 rounded-full">
                          <CheckCircle size={14} />
                          Completed
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium bg-amber-100 text-amber-700 rounded-full">
                          <Clock size={14} />
                          Pending
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {entry.completedAt || '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

