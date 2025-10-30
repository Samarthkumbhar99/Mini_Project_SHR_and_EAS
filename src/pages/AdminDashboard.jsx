import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout/Layout';
import KPICard from '../components/Dashboard/KPICard';
import OperationalWidget from '../components/Dashboard/OperationalWidget';
import { 
  Bed, 
  Users, 
  DollarSign, 
  Activity, 
  UserPlus, 
  Search, 
  AlertTriangle,
  TrendingUp,
  Clock,
  Heart
} from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const [kpiData, setKpiData] = useState({
    bedOccupancy: 78,
    totalPatients: 342,
    dailyRevenue: 125000,
    staffOnDuty: 89
  });

  const [operationalData, setOperationalData] = useState({
    patientStats: {
      inpatients: 156,
      outpatients: 186,
      avgLengthOfStay: 4.2,
      newAdmissions: 23
    },
    financialOverview: {
      pendingClaims: 45,
      totalExpenses: 89000,
      revenueGrowth: 12.5
    },
    resourceManagement: {
      availableBeds: 68,
      criticalInventory: 3,
      staffUtilization: 92
    }
  });

  const quickActionButtons = [
    {
      to: '/patients/add',
      icon: UserPlus,
      label: 'Add Patient',
      description: 'Register new patient',
      color: 'bg-green-500 hover:bg-green-600'
    },
    {
      to: '/patients/search',
      icon: Search,
      label: 'Search Patient',
      description: 'Find patient records',
      color: 'bg-blue-500 hover:bg-blue-600'
    },
    {
      to: '/emergency/new',
      icon: AlertTriangle,
      label: 'Emergency Entry',
      description: 'Urgent patient intake',
      color: 'bg-red-500 hover:bg-red-600'
    }
  ];

  const recentAlerts = [
    { id: 1, type: 'critical', message: 'ICU Bed 12 - Patient vitals critical', time: '2 min ago' },
    { id: 2, type: 'warning', message: 'Pharmacy - Low stock: Morphine', time: '15 min ago' },
    { id: 3, type: 'info', message: 'New patient admission - Room 204', time: '1 hour ago' }
  ];

  const commonDiagnoses = [
    { diagnosis: 'Hypertension', count: 45, percentage: 13.2 },
    { diagnosis: 'Diabetes Type 2', count: 38, percentage: 11.1 },
    { diagnosis: 'Pneumonia', count: 29, percentage: 8.5 },
    { diagnosis: 'Chest Pain', count: 24, percentage: 7.0 },
    { diagnosis: 'Fractures', count: 19, percentage: 5.6 }
  ];

  return (
    <Layout 
      title="Administrator Dashboard" 
      subtitle="Hospital Operations Overview & Strategic Insights"
    >
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <KPICard
          title="Bed Occupancy Rate"
          value={`${kpiData.bedOccupancy}%`}
          change="+5% from yesterday"
          changeType="positive"
          icon={Bed}
          color="blue"
        />
        <KPICard
          title="Total Patients"
          value={kpiData.totalPatients}
          change="+12 new today"
          changeType="positive"
          icon={Users}
          color="green"
        />
        <KPICard
          title="Daily Revenue"
          value={`$${(kpiData.dailyRevenue / 1000).toFixed(0)}K`}
          change="+8.5% vs avg"
          changeType="positive"
          icon={DollarSign}
          color="yellow"
        />
        <KPICard
          title="Staff on Duty"
          value={kpiData.staffOnDuty}
          change="Optimal levels"
          changeType="neutral"
          icon={Activity}
          color="purple"
        />
      </div>

      {/* Quick Action Buttons */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {quickActionButtons.map((action) => {
            const Icon = action.icon;
            return (
              <Link
                key={action.to}
                to={action.to}
                className={`${action.color} text-white p-6 rounded-lg shadow-sm transition-all duration-200 transform hover:scale-105`}
              >
                <div className="flex items-center space-x-4">
                  <Icon className="h-8 w-8" />
                  <div>
                    <h3 className="text-lg font-semibold">{action.label}</h3>
                    <p className="text-sm opacity-90">{action.description}</p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Operational Summary Widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Patient Statistics */}
        <OperationalWidget title="Patient Statistics">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Inpatients</span>
              <span className="font-semibold">{operationalData.patientStats.inpatients}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Outpatients</span>
              <span className="font-semibold">{operationalData.patientStats.outpatients}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Avg Length of Stay</span>
              <span className="font-semibold">{operationalData.patientStats.avgLengthOfStay} days</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">New Admissions Today</span>
              <span className="font-semibold text-green-600">+{operationalData.patientStats.newAdmissions}</span>
            </div>
          </div>
        </OperationalWidget>

        {/* Financial Overview */}
        <OperationalWidget title="Financial Overview">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Pending Claims</span>
              <span className="font-semibold text-yellow-600">{operationalData.financialOverview.pendingClaims}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Total Expenses</span>
              <span className="font-semibold">${(operationalData.financialOverview.totalExpenses / 1000).toFixed(0)}K</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Revenue Growth</span>
              <span className="font-semibold text-green-600">+{operationalData.financialOverview.revenueGrowth}%</span>
            </div>
            <div className="pt-2">
              <div className="flex items-center space-x-2 text-sm text-green-600">
                <TrendingUp className="h-4 w-4" />
                <span>Performance above target</span>
              </div>
            </div>
          </div>
        </OperationalWidget>

        {/* Resource Management */}
        <OperationalWidget title="Resource Management">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Available Beds</span>
              <span className="font-semibold text-green-600">{operationalData.resourceManagement.availableBeds}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Critical Inventory</span>
              <span className="font-semibold text-red-600">{operationalData.resourceManagement.criticalInventory} items</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Staff Utilization</span>
              <span className="font-semibold">{operationalData.resourceManagement.staffUtilization}%</span>
            </div>
            <div className="pt-2">
              <div className="flex items-center space-x-2 text-sm text-yellow-600">
                <Clock className="h-4 w-4" />
                <span>Monitor inventory levels</span>
              </div>
            </div>
          </div>
        </OperationalWidget>
      </div>

      {/* Clinical Performance and Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Common Diagnoses */}
        <OperationalWidget title="Common Diagnoses (This Month)">
          <div className="space-y-3">
            {commonDiagnoses.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium text-gray-900">{item.diagnosis}</span>
                    <span className="text-sm text-gray-600">{item.count} cases</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-500 h-2 rounded-full" 
                      style={{ width: `${item.percentage * 5}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </OperationalWidget>

        {/* Recent Alerts */}
        <OperationalWidget title="Recent Alerts & Notifications">
          <div className="space-y-3">
            {recentAlerts.map((alert) => (
              <div key={alert.id} className="flex items-start space-x-3 p-3 rounded-lg bg-gray-50">
                <div className={`p-1 rounded-full ${
                  alert.type === 'critical' ? 'bg-red-100' :
                  alert.type === 'warning' ? 'bg-yellow-100' : 'bg-blue-100'
                }`}>
                  {alert.type === 'critical' ? (
                    <Heart className="h-4 w-4 text-red-600" />
                  ) : alert.type === 'warning' ? (
                    <AlertTriangle className="h-4 w-4 text-yellow-600" />
                  ) : (
                    <Activity className="h-4 w-4 text-blue-600" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{alert.message}</p>
                  <p className="text-xs text-gray-500 mt-1">{alert.time}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4">
            <Link 
              to="/emergency" 
              className="text-sm text-blue-600 hover:text-blue-800 font-medium"
            >
              View all alerts →
            </Link>
          </div>
        </OperationalWidget>
      </div>
    </Layout>
  );
};

export default AdminDashboard;
