# Aluminium Furnace & Dross Plant Management System

A comprehensive frontend management system for aluminium furnace operations, built with Next.js and Tailwind CSS.

## Features

### 📊 Dashboard
- Real-time KPIs and statistics
- Production trends and charts
- Temperature monitoring overview
- Recent activities feed

### 🏭 Production Reporting
- Daily production entry forms
- Shift-based logging (A, B, C)
- Automatic yield calculations
- Supervisor approval system
- Production history tracking

### 👥 Shift Handover
- Structured handover forms
- Checklist-based procedures
- Shift transition tracking
- Handover history log

### 🌡️ Furnace Temperature & Thermocouple
- Manual temperature entry
- Multiple furnace tracking
- Real-time charts and trends
- Temperature deviation alerts
- Historical data visualization

### 🔧 Maintenance Management
- TRF & REF maintenance checklists
- Weekly/Monthly/Quarterly schedules
- Technician assignment
- Task progress tracking
- Digital signature capture

### 🚨 Alerts & Scrap Tracking
- Real-time temperature alerts
- Customizable alert thresholds
- Scrap entry module
- Category-based scrap tracking
- Supervisor notifications

### 📄 Reports & Export
- PDF and Excel export
- Historical logs with filters
- Audit log tracking
- Multiple report types

### 📈 Analytics & Management Dashboard
- Production KPIs
- Yield and scrap rate analysis
- Maintenance compliance tracking
- Performance forecasting placeholder

## Technology Stack

- **Framework**: Next.js 16
- **Styling**: Tailwind CSS 4
- **Charts**: Recharts
- **Icons**: Lucide React
- **Language**: TypeScript

## Project Structure

```
myapp/
├── app/
│   ├── page.tsx                 # Main dashboard
│   ├── layout.tsx               # Root layout
│   ├── globals.css              # Global styles
│   ├── production/              # Production module
│   ├── shift-handover/          # Shift handover module
│   ├── furnace-temperature/     # Temperature module
│   ├── maintenance/             # Maintenance module
│   ├── alerts-scrap/            # Alerts & scrap module
│   ├── reports/                 # Reports module
│   └── analytics/               # Analytics module
├── components/
│   ├── Layout/
│   │   ├── Sidebar.tsx          # Navigation sidebar
│   │   └── MainLayout.tsx       # Main layout wrapper
│   └── Dashboard/
│       └── StatCard.tsx         # Reusable stat card component
└── public/                      # Static assets
```

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

## Features Overview

### User Roles
- **Admin**: Full system access
- **Supervisor**: Approval and oversight
- **Operators**: Shift operations and data entry
- **Maintenance Technicians**: Maintenance task management
- **Management**: Analytics and reporting

### Key Modules

1. **Dashboard**: Central hub with KPIs and overview
2. **Production**: Daily production tracking and reporting
3. **Shift Handover**: Structured shift transitions
4. **Furnace Temperature**: Real-time temperature monitoring
5. **Maintenance**: Scheduled maintenance management
6. **Alerts & Scrap**: Alert system and scrap tracking
7. **Reports**: Exportable reports in PDF/Excel
8. **Analytics**: Performance metrics and insights

## Notes

- This is a **frontend-only** implementation
- All data is currently mock/static data
- No authentication is implemented (starts directly with dashboard)
- Backend integration can be added later

## License

Private project - All rights reserved
