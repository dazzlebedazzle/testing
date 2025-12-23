'use client';

import MainLayout from '@/components/Layout/MainLayout';
import { Plus, Wrench, Calendar, CheckCircle, Clock, AlertCircle, User } from 'lucide-react';
import { useState } from 'react';

const maintenanceTasks = [
  {
    id: 1,
    type: 'TRF',
    furnace: 'Furnace #1',
    schedule: 'Weekly',
    dueDate: '2024-01-20',
    status: 'scheduled',
    assignedTo: 'Tech Team A',
    priority: 'high',
  },
  {
    id: 2,
    type: 'REF',
    furnace: 'Furnace #3',
    schedule: 'Monthly',
    dueDate: '2024-01-18',
    status: 'in-progress',
    assignedTo: 'Tech Team B',
    priority: 'medium',
  },
  {
    id: 3,
    type: 'TRF',
    furnace: 'Furnace #2',
    schedule: 'Quarterly',
    dueDate: '2024-01-15',
    status: 'overdue',
    assignedTo: 'Tech Team A',
    priority: 'high',
  },
  {
    id: 4,
    type: 'REF',
    furnace: 'Furnace #4',
    schedule: 'Weekly',
    dueDate: '2024-01-22',
    status: 'completed',
    assignedTo: 'Tech Team C',
    priority: 'low',
  },
];

const trfChecklist = [
  'Visual inspection of furnace structure',
  'Check refractory lining condition',
  'Inspect burners and flame patterns',
  'Verify temperature sensors calibration',
  'Check gas supply and pressure',
  'Inspect exhaust system',
  'Test safety interlocks',
  'Verify control system operation',
];

const refChecklist = [
  'Check electrical connections',
  'Inspect heating elements',
  'Verify temperature controllers',
  'Check insulation integrity',
  'Inspect door seals',
  'Test emergency stop functions',
  'Verify data logging system',
  'Check power supply stability',
];

export default function MaintenancePage() {
  const [showForm, setShowForm] = useState(false);
  const [selectedTask, setSelectedTask] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    type: 'TRF',
    furnace: 'Furnace #1',
    schedule: 'Weekly',
    dueDate: '',
    assignedTo: '',
    priority: 'medium',
    checklist: trfChecklist.reduce((acc, item) => ({ ...acc, [item]: false }), {} as Record<string, boolean>),
    notes: '',
    signature: '',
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

  const handleTypeChange = (type: string) => {
    const checklist = type === 'TRF' ? trfChecklist : refChecklist;
    setFormData({
      ...formData,
      type,
      checklist: checklist.reduce((acc, item) => ({ ...acc, [item]: false }), {} as Record<string, boolean>),
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Maintenance task submitted:', formData);
    setShowForm(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-emerald-100 text-emerald-700';
      case 'in-progress':
        return 'bg-indigo-100 text-indigo-700';
      case 'scheduled':
        return 'bg-amber-100 text-amber-700';
      case 'overdue':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-slate-100 text-slate-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-700';
      case 'medium':
        return 'bg-amber-100 text-amber-700';
      case 'low':
        return 'bg-emerald-100 text-emerald-700';
      default:
        return 'bg-slate-100 text-slate-800';
    }
  };

  const currentChecklist = formData.type === 'TRF' ? trfChecklist : refChecklist;

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Maintenance Management</h1>
            <p className="text-slate-800 mt-1">Schedule and track maintenance activities</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 shadow-sm hover:shadow-md transition-all font-semibold"
          >
            <Plus size={20} />
            New Task
          </button>
        </div>

        {/* Maintenance Form */}
        {showForm && (
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">Create Maintenance Task</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-1">
                    Maintenance Type
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) => handleTypeChange(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="TRF">TRF (Thermal Recovery Furnace)</option>
                    <option value="REF">REF (Rotary Electric Furnace)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-1">
                    Furnace
                  </label>
                  <select
                    value={formData.furnace}
                    onChange={(e) => setFormData({ ...formData, furnace: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option>Furnace #1</option>
                    <option>Furnace #2</option>
                    <option>Furnace #3</option>
                    <option>Furnace #4</option>
                    <option>Furnace #5</option>
                    <option>Furnace #6</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-1">
                    Schedule
                  </label>
                  <select
                    value={formData.schedule}
                    onChange={(e) => setFormData({ ...formData, schedule: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option>Weekly</option>
                    <option>Monthly</option>
                    <option>Quarterly</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-1">
                    Due Date
                  </label>
                  <input
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-1">
                    Assigned To
                  </label>
                  <input
                    type="text"
                    value={formData.assignedTo}
                    onChange={(e) => setFormData({ ...formData, assignedTo: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-1">
                    Priority
                  </label>
                  <select
                    value={formData.priority}
                    onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
              </div>

              {/* Checklist */}
              <div>
                <label className="block text-sm font-medium text-gray-800 mb-3">
                  {formData.type} Maintenance Checklist
                </label>
                <div className="space-y-2 bg-gray-50 p-4 rounded-lg">
                  {currentChecklist.map((item) => (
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
                  Notes
                </label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Additional notes or observations..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-800 mb-1">
                  Technician Signature
                </label>
                <input
                  type="text"
                  value={formData.signature}
                  onChange={(e) => setFormData({ ...formData, signature: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter technician name for signature"
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="submit"
                  className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 shadow-sm hover:shadow-md transition-all font-semibold"
                >
                  Create Task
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

        {/* Maintenance Tasks Table */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-200">
            <h2 className="text-xl font-semibold text-slate-900">Maintenance Tasks</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-900 text-white border-b border-slate-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">
                    Furnace
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">
                    Schedule
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">
                    Due Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">
                    Assigned To
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">
                    Priority
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {maintenanceTasks.map((task) => (
                  <tr key={task.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {task.type}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {task.furnace}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {task.schedule}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {task.dueDate}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {task.assignedTo}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${getPriorityColor(task.priority)}`}>
                        {task.priority}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${getStatusColor(task.status)}`}>
                        {task.status}
                      </span>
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

