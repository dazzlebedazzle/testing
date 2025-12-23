'use client';

import MainLayout from '@/components/Layout/MainLayout';
import { Plus, AlertTriangle, Package, Bell, TrendingUp } from 'lucide-react';
import { useState } from 'react';

const alerts = [
  {
    id: 1,
    type: 'temperature',
    severity: 'critical',
    title: 'High Temperature Alert',
    description: 'Furnace #3 temperature exceeded 780°C',
    furnace: 'Furnace #3',
    value: '785°C',
    threshold: '780°C',
    timestamp: '2024-01-15 14:30',
    status: 'active',
  },
  {
    id: 2,
    type: 'temperature',
    severity: 'warning',
    title: 'Temperature Deviation',
    description: 'Furnace #1 temperature below optimal range',
    furnace: 'Furnace #1',
    value: '745°C',
    threshold: '750°C',
    timestamp: '2024-01-15 13:15',
    status: 'active',
  },
  {
    id: 3,
    type: 'maintenance',
    severity: 'warning',
    title: 'Maintenance Overdue',
    description: 'Furnace #2 maintenance task is overdue',
    furnace: 'Furnace #2',
    value: '2 days',
    threshold: 'Due date',
    timestamp: '2024-01-15 10:00',
    status: 'acknowledged',
  },
];

const scrapEntries = [
  {
    id: 1,
    date: '2024-01-15',
    shift: 'Shift A',
    category: 'Oxide Dross',
    quantity: 45,
    unit: 'kg',
    operator: 'John Doe',
    notes: 'Normal production scrap',
  },
  {
    id: 2,
    date: '2024-01-15',
    shift: 'Shift B',
    category: 'Metal Loss',
    quantity: 12,
    unit: 'kg',
    operator: 'Mike Johnson',
    notes: 'Minor spillage during transfer',
  },
  {
    id: 3,
    date: '2024-01-14',
    shift: 'Shift C',
    category: 'Oxide Dross',
    quantity: 38,
    unit: 'kg',
    operator: 'Sarah Williams',
    notes: 'Standard operation',
  },
];

const scrapCategories = ['Oxide Dross', 'Metal Loss', 'Slag', 'Other'];

export default function AlertsScrapPage() {
  const [showScrapForm, setShowScrapForm] = useState(false);
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    shift: 'Shift A',
    category: 'Oxide Dross',
    quantity: '',
    unit: 'kg',
    operator: '',
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Scrap entry submitted:', formData);
    setShowScrapForm(false);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-50 border-2 border-red-500 text-red-900';
      case 'warning':
        return 'bg-amber-50 border-2 border-amber-500 text-amber-900';
      case 'info':
        return 'bg-indigo-50 border-2 border-indigo-500 text-indigo-900';
      default:
        return 'bg-slate-50 border-2 border-slate-500 text-slate-900';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-red-100 text-red-700';
      case 'acknowledged':
        return 'bg-amber-100 text-amber-700';
      case 'resolved':
        return 'bg-emerald-100 text-emerald-700';
      default:
        return 'bg-slate-100 text-slate-800';
    }
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Alerts & Scrap Tracking</h1>
            <p className="text-slate-800 mt-1">Monitor alerts and track scrap production</p>
          </div>
          <button
            onClick={() => setShowScrapForm(!showScrapForm)}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 shadow-sm hover:shadow-md transition-all font-semibold"
          >
            <Plus size={20} />
            Add Scrap Entry
          </button>
        </div>

        {/* Alerts Section */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Bell className="text-red-600" size={24} />
            <h2 className="text-xl font-semibold text-slate-900">Active Alerts</h2>
            <span className="ml-auto px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium">
              {alerts.filter(a => a.status === 'active').length} Active
            </span>
          </div>
          <div className="space-y-4">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className={`p-4 rounded-lg border-2 ${getSeverityColor(alert.severity)}`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle size={20} />
                      <h3 className="font-semibold">{alert.title}</h3>
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${getStatusColor(alert.status)}`}>
                        {alert.status}
                      </span>
                    </div>
                    <p className="text-sm mb-2">{alert.description}</p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="text-gray-800">Furnace:</span>
                        <span className="ml-2 font-medium">{alert.furnace}</span>
                      </div>
                      <div>
                        <span className="text-gray-800">Value:</span>
                        <span className="ml-2 font-medium">{alert.value}</span>
                      </div>
                      <div>
                        <span className="text-gray-800">Threshold:</span>
                        <span className="ml-2 font-medium">{alert.threshold}</span>
                      </div>
                      <div>
                        <span className="text-gray-800">Time:</span>
                        <span className="ml-2 font-medium">{alert.timestamp.split(' ')[1]}</span>
                      </div>
                    </div>
                  </div>
                  <div className="ml-4">
                    {alert.status === 'active' && (
                      <button className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 shadow-sm hover:shadow-md transition-all text-sm font-medium">
                        Acknowledge
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scrap Entry Form */}
        {showScrapForm && (
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">Add Scrap Entry</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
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
                    Shift
                  </label>
                  <select
                    value={formData.shift}
                    onChange={(e) => setFormData({ ...formData, shift: e.target.value })}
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
                    Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    {scrapCategories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-1">
                    Quantity
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                      min="0"
                      step="0.01"
                    />
                    <select
                      value={formData.unit}
                      onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>kg</option>
                      <option>tons</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-1">
                    Operator
                  </label>
                  <input
                    type="text"
                    value={formData.operator}
                    onChange={(e) => setFormData({ ...formData, operator: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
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
                  placeholder="Additional notes about the scrap..."
                />
              </div>
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 shadow-sm hover:shadow-md transition-all font-semibold"
                >
                  Submit Entry
                </button>
                <button
                  type="button"
                  onClick={() => setShowScrapForm(false)}
                  className="px-6 py-2 bg-slate-100 text-slate-800 rounded-lg hover:bg-slate-200 transition-all font-semibold"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Scrap Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-800">Total Scrap (Today)</h3>
              <Package className="text-purple-500" size={20} />
            </div>
            <p className="text-3xl font-bold text-gray-900">95 kg</p>
            <p className="text-sm text-gray-800 mt-1">Across all shifts</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-800">Scrap Rate</h3>
              <TrendingUp className="text-green-500" size={20} />
            </div>
            <p className="text-3xl font-bold text-gray-900">2.8%</p>
            <p className="text-sm text-green-600 mt-1">↓ 0.5% from yesterday</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-800">Most Common</h3>
              <Package className="text-blue-500" size={20} />
            </div>
            <p className="text-3xl font-bold text-gray-900">Oxide Dross</p>
            <p className="text-sm text-gray-800 mt-1">83 kg today</p>
          </div>
        </div>

        {/* Scrap Entries Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Scrap Entries</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-800 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-800 uppercase tracking-wider">
                    Shift
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-800 uppercase tracking-wider">
                    Category
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-800 uppercase tracking-wider">
                    Quantity
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-800 uppercase tracking-wider">
                    Operator
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-800 uppercase tracking-wider">
                    Notes
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {scrapEntries.map((entry) => (
                  <tr key={entry.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {entry.date}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {entry.shift}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {entry.category}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {entry.quantity} {entry.unit}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {entry.operator}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {entry.notes}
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

