'use client';

import MainLayout from '@/components/Layout/MainLayout';
import { Plus, Thermometer, AlertTriangle, TrendingUp } from 'lucide-react';
import { useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const furnaces = ['Furnace #1', 'Furnace #2', 'Furnace #3', 'Furnace #4', 'Furnace #5', 'Furnace #6'];

const temperatureData = [
  { time: '00:00', 'Furnace #1': 750, 'Furnace #2': 755, 'Furnace #3': 760, 'Furnace #4': 0 },
  { time: '04:00', 'Furnace #1': 752, 'Furnace #2': 758, 'Furnace #3': 762, 'Furnace #4': 0 },
  { time: '08:00', 'Furnace #1': 755, 'Furnace #2': 760, 'Furnace #3': 765, 'Furnace #4': 0 },
  { time: '12:00', 'Furnace #1': 758, 'Furnace #2': 763, 'Furnace #3': 768, 'Furnace #4': 0 },
  { time: '16:00', 'Furnace #1': 760, 'Furnace #2': 765, 'Furnace #3': 770, 'Furnace #4': 0 },
  { time: '20:00', 'Furnace #1': 758, 'Furnace #2': 763, 'Furnace #3': 768, 'Furnace #4': 0 },
];

const recentReadings = [
  { id: 1, furnace: 'Furnace #1', temperature: 760, timestamp: '2024-01-15 14:30', status: 'normal', operator: 'John Doe' },
  { id: 2, furnace: 'Furnace #2', temperature: 765, timestamp: '2024-01-15 14:30', status: 'normal', operator: 'John Doe' },
  { id: 3, furnace: 'Furnace #3', temperature: 770, timestamp: '2024-01-15 14:30', status: 'warning', operator: 'John Doe' },
  { id: 4, furnace: 'Furnace #4', temperature: 0, timestamp: '2024-01-15 14:30', status: 'offline', operator: 'John Doe' },
];

export default function FurnaceTemperaturePage() {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    furnace: 'Furnace #1',
    temperature: '',
    timestamp: new Date().toISOString().slice(0, 16),
    operator: '',
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Temperature entry submitted:', formData);
    setShowForm(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'normal':
        return 'bg-emerald-100 text-emerald-700';
      case 'warning':
        return 'bg-amber-100 text-amber-700';
      case 'critical':
        return 'bg-red-100 text-red-700';
      case 'offline':
        return 'bg-slate-100 text-slate-800';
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
            <h1 className="text-3xl font-bold text-slate-900">Furnace Temperature & Thermocouple</h1>
            <p className="text-slate-800 mt-1">Monitor and log furnace temperatures</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 shadow-sm hover:shadow-md transition-all font-semibold"
          >
            <Plus size={20} />
            Add Reading
          </button>
        </div>

        {/* Temperature Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {recentReadings.map((reading) => (
            <div
              key={reading.id}
              className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-gray-900">{reading.furnace}</h3>
                <Thermometer className="text-red-500" size={20} />
              </div>
              <div className="mb-2">
                <p className="text-3xl font-bold text-gray-900">
                  {reading.temperature > 0 ? `${reading.temperature}°C` : 'Offline'}
                </p>
              </div>
              <div className="flex items-center justify-between">
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${getStatusColor(reading.status)}`}>
                  {reading.status}
                </span>
                <span className="text-xs text-gray-800">{reading.timestamp.split(' ')[1]}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Temperature Entry Form */}
        {showForm && (
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">Add Temperature Reading</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                    {furnaces.map((furnace) => (
                      <option key={furnace} value={furnace}>
                        {furnace}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-1">
                    Temperature (°C)
                  </label>
                  <input
                    type="number"
                    value={formData.temperature}
                    onChange={(e) => setFormData({ ...formData, temperature: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                    min="0"
                    max="1000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-1">
                    Timestamp
                  </label>
                  <input
                    type="datetime-local"
                    value={formData.timestamp}
                    onChange={(e) => setFormData({ ...formData, timestamp: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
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
                  placeholder="Any observations or notes..."
                />
              </div>
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 shadow-sm hover:shadow-md transition-all font-semibold"
                >
                  Submit Reading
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

        {/* Temperature Trend Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-slate-900">Temperature Trend (24 Hours)</h2>
            <div className="flex gap-2">
              <select className="px-3 py-1 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                <option>Last 24 Hours</option>
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
              </select>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={temperatureData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis label={{ value: 'Temperature (°C)', angle: -90, position: 'insideLeft' }} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="Furnace #1" stroke="#3B82F6" strokeWidth={2} />
              <Line type="monotone" dataKey="Furnace #2" stroke="#10B981" strokeWidth={2} />
              <Line type="monotone" dataKey="Furnace #3" stroke="#F59E0B" strokeWidth={2} />
              <Line type="monotone" dataKey="Furnace #4" stroke="#EF4444" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Readings Table */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-200">
            <h2 className="text-xl font-semibold text-slate-900">Recent Temperature Readings</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-900 text-white border-b border-slate-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">
                    Furnace
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">
                    Temperature
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">
                    Timestamp
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">
                    Operator
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {recentReadings.map((reading) => (
                  <tr key={reading.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {reading.furnace}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {reading.temperature > 0 ? `${reading.temperature}°C` : '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {reading.timestamp}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${getStatusColor(reading.status)}`}>
                        {reading.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {reading.operator}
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

