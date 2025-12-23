'use client';

import MainLayout from '@/components/Layout/MainLayout';
import { Download, FileText, FileSpreadsheet, Calendar, Filter, Search } from 'lucide-react';
import { useState } from 'react';

const reportTypes = [
  { id: 1, name: 'Production Report', type: 'production', icon: FileText },
  { id: 2, name: 'Temperature Log', type: 'temperature', icon: FileText },
  { id: 3, name: 'Maintenance Report', type: 'maintenance', icon: FileText },
  { id: 4, name: 'Scrap Report', type: 'scrap', icon: FileText },
  { id: 5, name: 'Shift Handover Log', type: 'handover', icon: FileText },
  { id: 6, name: 'Alerts Summary', type: 'alerts', icon: FileText },
];

const recentReports = [
  {
    id: 1,
    name: 'Production Report - Week 2',
    type: 'production',
    format: 'PDF',
    generatedAt: '2024-01-15 10:30',
    period: '2024-01-08 to 2024-01-14',
  },
  {
    id: 2,
    name: 'Temperature Log - January',
    type: 'temperature',
    format: 'Excel',
    generatedAt: '2024-01-14 15:20',
    period: '2024-01-01 to 2024-01-31',
  },
  {
    id: 3,
    name: 'Maintenance Report - Q1',
    type: 'maintenance',
    format: 'PDF',
    generatedAt: '2024-01-13 09:15',
    period: '2024-01-01 to 2024-03-31',
  },
];

export default function ReportsPage() {
  const [selectedReport, setSelectedReport] = useState<number | null>(null);
  const [filters, setFilters] = useState({
    startDate: '',
    endDate: '',
    shift: '',
    furnace: '',
  });

  const handleGenerateReport = (reportType: string) => {
    console.log('Generating report:', reportType, filters);
    // Handle report generation
  };

  const handleDownload = (reportId: number) => {
    console.log('Downloading report:', reportId);
    // Handle download
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Reports & Export</h1>
          <p className="text-slate-800 mt-1">Generate and download reports in PDF or Excel format</p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Filter size={20} className="text-indigo-600" />
            <h2 className="text-lg font-semibold text-slate-900">Report Filters</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-800 mb-1">
                Start Date
              </label>
              <input
                type="date"
                value={filters.startDate}
                onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-800 mb-1">
                End Date
              </label>
              <input
                type="date"
                value={filters.endDate}
                onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-800 mb-1">
                Shift
              </label>
              <select
                value={filters.shift}
                onChange={(e) => setFilters({ ...filters, shift: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">All Shifts</option>
                <option>Shift A</option>
                <option>Shift B</option>
                <option>Shift C</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-800 mb-1">
                Furnace
              </label>
              <select
                value={filters.furnace}
                onChange={(e) => setFilters({ ...filters, furnace: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">All Furnaces</option>
                <option>Furnace #1</option>
                <option>Furnace #2</option>
                <option>Furnace #3</option>
                <option>Furnace #4</option>
                <option>Furnace #5</option>
                <option>Furnace #6</option>
              </select>
            </div>
          </div>
        </div>

        {/* Report Types */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reportTypes.map((report) => {
            const Icon = report.icon;
            return (
              <div
                key={report.id}
                className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-indigo-50 rounded-lg">
                    <Icon className="text-indigo-600" size={24} />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">{report.name}</h3>
                </div>
                <p className="text-sm text-gray-800 mb-4">
                  Generate detailed {report.name.toLowerCase()} with filters and export options.
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleGenerateReport(report.type)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 shadow-sm hover:shadow-md transition-all text-sm font-medium"
                  >
                    <FileText size={16} />
                    PDF
                  </button>
                  <button
                    onClick={() => handleGenerateReport(report.type)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 shadow-sm hover:shadow-md transition-all text-sm font-medium"
                  >
                    <FileSpreadsheet size={16} />
                    Excel
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Recent Reports */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Recent Reports</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-800 uppercase tracking-wider">
                    Report Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-800 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-800 uppercase tracking-wider">
                    Format
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-800 uppercase tracking-wider">
                    Period
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-800 uppercase tracking-wider">
                    Generated At
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-800 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {recentReports.map((report) => (
                  <tr key={report.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {report.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {report.type}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                        report.format === 'PDF' 
                          ? 'bg-red-100 text-red-800' 
                          : 'bg-green-100 text-green-800'
                      }`}>
                        {report.format}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {report.period}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {report.generatedAt}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button
                        onClick={() => handleDownload(report.id)}
                        className="flex items-center gap-1 px-3 py-1 text-sm text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        <Download size={16} />
                        Download
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Audit Log */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Audit Log</h2>
          <div className="space-y-3">
            <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Report generated: Production Report - Week 2</p>
                <p className="text-xs text-gray-800">Admin User • 2024-01-15 10:30</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Data exported: Temperature Log - January</p>
                <p className="text-xs text-gray-800">Supervisor • 2024-01-14 15:20</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Report generated: Maintenance Report - Q1</p>
                <p className="text-xs text-gray-800">Admin User • 2024-01-13 09:15</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

