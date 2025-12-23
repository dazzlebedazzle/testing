'use client';

import MainLayout from '@/components/Layout/MainLayout';
import { TrendingUp, TrendingDown, BarChart3, PieChart as PieChartIcon } from 'lucide-react';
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
  Cell,
  AreaChart,
  Area,
} from 'recharts';

const productionTrend = [
  { month: 'Jan', production: 42000, target: 45000 },
  { month: 'Feb', production: 43500, target: 45000 },
  { month: 'Mar', production: 44200, target: 45000 },
  { month: 'Apr', production: 43800, target: 45000 },
  { month: 'May', production: 45000, target: 45000 },
  { month: 'Jun', production: 43200, target: 45000 },
];

const yieldData = [
  { month: 'Jan', yield: 92.5 },
  { month: 'Feb', yield: 93.2 },
  { month: 'Mar', yield: 94.1 },
  { month: 'Apr', yield: 93.8 },
  { month: 'May', yield: 94.5 },
  { month: 'Jun', yield: 94.2 },
];

const scrapByCategory = [
  { name: 'Oxide Dross', value: 65, color: '#dc2626' },
  { name: 'Metal Loss', value: 20, color: '#16a34a' },
  { name: 'Slag', value: 10, color: '#2563eb' },
  { name: 'Other', value: 5, color: '#f59e0b' },
];

const maintenanceDistribution = [
  { type: 'TRF', completed: 45, pending: 8, overdue: 2 },
  { type: 'REF', completed: 38, pending: 5, overdue: 1 },
];

const kpiData = [
  { label: 'Overall Yield', value: '94.5%', change: '+2.1%', trend: 'up' },
  { label: 'Scrap Rate', value: '2.8%', change: '-0.5%', trend: 'down' },
  { label: 'Avg Production', value: '1,420 kg', change: '+5.2%', trend: 'up' },
  { label: 'Maintenance Compliance', value: '87%', change: '+3%', trend: 'up' },
];

export default function AnalyticsPage() {
  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Management Dashboard & Analytics</h1>
          <p className="text-slate-800 mt-1">Comprehensive performance metrics and insights</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {kpiData.map((kpi, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
              <p className="text-sm font-medium text-slate-800 mb-2">{kpi.label}</p>
              <p className="text-3xl font-bold text-slate-900 mb-2">{kpi.value}</p>
              <div className={`flex items-center gap-1 text-sm font-medium ${
                kpi.trend === 'up' ? 'text-emerald-600' : 'text-red-600'
              }`}>
                {kpi.trend === 'up' ? (
                  <TrendingUp size={16} />
                ) : (
                  <TrendingDown size={16} />
                )}
                <span>{kpi.change}</span>
                <span className="text-slate-800">vs last month</span>
              </div>
            </div>
          ))}
        </div>

        {/* Production Trend Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-xl font-semibold text-slate-900 mb-4">Production Trend (6 Months)</h2>
          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={productionTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Area
                type="monotone"
                dataKey="production"
                stroke="#6366f1"
                fill="#6366f1"
                fillOpacity={0.6}
                name="Actual Production"
              />
              <Area
                type="monotone"
                dataKey="target"
                stroke="#14b8a6"
                fill="#14b8a6"
                fillOpacity={0.3}
                strokeDasharray="5 5"
                name="Target"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Yield Trend */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">Yield Rate Trend</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={yieldData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" stroke="#64748b" />
                <YAxis domain={[90, 96]} stroke="#64748b" />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="yield"
                  stroke="#14b8a6"
                  strokeWidth={3}
                  name="Yield %"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Scrap Distribution */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">Scrap Distribution by Category</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={scrapByCategory}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${((percent ?? 0) * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {scrapByCategory.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Maintenance Distribution */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Maintenance Distribution</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={maintenanceDistribution}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="type" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="completed" stackId="a" fill="#14b8a6" name="Completed" />
                <Bar dataKey="pending" stackId="a" fill="#f59e0b" name="Pending" />
                <Bar dataKey="overdue" stackId="a" fill="#ef4444" name="Overdue" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Performance Summary */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Performance Summary</h2>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-800">Production Efficiency</span>
                  <span className="text-sm font-bold text-gray-900">94.5%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '94.5%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-800">Quality Score</span>
                  <span className="text-sm font-bold text-gray-900">92.3%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '92.3%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-800">Maintenance Compliance</span>
                  <span className="text-sm font-bold text-gray-900">87%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-purple-500 h-2 rounded-full" style={{ width: '87%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-800">Safety Score</span>
                  <span className="text-sm font-bold text-gray-900">98.5%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '98.5%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Forecast Placeholder */}
        <div className="bg-indigo-50 rounded-xl border border-indigo-200 p-6">
          <div className="flex items-center gap-3 mb-2">
            <BarChart3 className="text-indigo-600" size={24} />
            <h2 className="text-xl font-semibold text-slate-900">Performance Forecasting</h2>
          </div>
          <p className="text-slate-800 mb-4">
            Advanced forecasting and predictive analytics will be available in future updates.
            This feature will help predict production trends, maintenance needs, and optimize operations.
          </p>
          <div className="flex gap-2">
            <span className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm font-medium">
              Coming Soon
            </span>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

