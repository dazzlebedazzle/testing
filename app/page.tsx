'use client';

import MainLayout from '@/components/Layout/MainLayout';
import StatCard from '@/components/Dashboard/StatCard';
import {
  Factory,
  TrendingUp,
  AlertTriangle,
  Wrench,
  Package,
  Activity,
  Thermometer,
  Users
} from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const productionData = [
  { name: 'Mon', production: 1200, target: 1500 },
  { name: 'Tue', production: 1350, target: 1500 },
  { name: 'Wed', production: 1420, target: 1500 },
  { name: 'Thu', production: 1380, target: 1500 },
  { name: 'Fri', production: 1500, target: 1500 },
  { name: 'Sat', production: 1320, target: 1500 },
  { name: 'Sun', production: 1280, target: 1500 },
];

const temperatureData = [
  { time: '00:00', temp: 750 },
  { time: '04:00', temp: 755 },
  { time: '08:00', temp: 760 },
  { time: '12:00', temp: 765 },
  { time: '16:00', temp: 770 },
  { time: '20:00', temp: 768 },
];

const shiftData = [
  { name: 'Shift A', value: 35, color: '#6366f1' },
  { name: 'Shift B', value: 40, color: '#14b8a6' },
  { name: 'Shift C', value: 25, color: '#8b5cf6' },
];

export default function Dashboard() {
  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-800 mt-1">Overview of plant operations and performance</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Daily Production"
            value="1,420"
            change="+5.2% from yesterday"
            changeType="positive"
            icon={Factory}
            iconColor="text-indigo-600"
          />
          <StatCard
            title="Yield Rate"
            value="94.5%"
            change="+2.1% improvement"
            changeType="positive"
            icon={TrendingUp}
            iconColor="text-emerald-600"
          />
          <StatCard
            title="Active Alerts"
            value="3"
            change="2 critical"
            changeType="negative"
            icon={AlertTriangle}
            iconColor="text-red-600"
          />
          <StatCard
            title="Pending Maintenance"
            value="5"
            change="2 overdue"
            changeType="negative"
            icon={Wrench}
            iconColor="text-amber-600"
          />
          <StatCard
            title="Scrap Rate"
            value="2.8%"
            change="-0.5% reduction"
            changeType="positive"
            icon={Package}
            iconColor="text-purple-600"
          />
          <StatCard
            title="Active Furnaces"
            value="4/6"
            change="2 in maintenance"
            changeType="neutral"
            icon={Activity}
            iconColor="text-indigo-600"
          />
          <StatCard
            title="Avg Temperature"
            value="765°C"
            change="Within range"
            changeType="positive"
            icon={Thermometer}
            iconColor="text-red-600"
          />
          <StatCard
            title="On-Duty Operators"
            value="12"
            change="Shift B active"
            changeType="neutral"
            icon={Users}
            iconColor="text-teal-600"
          />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Production Chart */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">Weekly Production Trend</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={productionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="production"
                  stroke="#6366f1"
                  strokeWidth={3}
                  name="Actual Production"
                  dot={{ fill: '#6366f1', r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="target"
                  stroke="#14b8a6"
                  strokeWidth={3}
                  strokeDasharray="5 5"
                  name="Target"
                  dot={{ fill: '#14b8a6', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Temperature Chart */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">Temperature Trend (24h)</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={temperatureData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="time" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="temp"
                  stroke="#ef4444"
                  strokeWidth={3}
                  name="Temperature (°C)"
                  dot={{ fill: '#ef4444', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Shift Distribution */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">Production by Shift</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={shiftData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${((percent ?? 0) * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {shiftData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Recent Activities */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">Recent Activities</h2>
            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3 bg-emerald-50 rounded-lg border border-emerald-200 hover:bg-emerald-100 transition-colors">
                <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-900">Production entry completed</p>
                  <p className="text-xs text-slate-800">Shift B - 2 hours ago</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-red-50 rounded-lg border border-red-200 hover:bg-red-100 transition-colors">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-900">Temperature alert triggered</p>
                    <p className="text-xs text-slate-800">Furnace #3 - 3 hours ago</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-indigo-50 rounded-lg border border-indigo-200 hover:bg-indigo-100 transition-colors">
                  <div className="w-2 h-2 bg-indigo-500 rounded-full mt-2"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-900">Maintenance scheduled</p>
                    <p className="text-xs text-slate-800">TRF #2 - 5 hours ago</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-amber-50 rounded-lg border border-amber-200 hover:bg-amber-100 transition-colors">
                  <div className="w-2 h-2 bg-amber-500 rounded-full mt-2"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-900">Shift handover completed</p>
                    <p className="text-xs text-slate-800">Shift A to B - 6 hours ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
