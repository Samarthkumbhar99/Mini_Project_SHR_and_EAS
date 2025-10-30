import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout/Layout';
import { 
  AlertTriangle, 
  Clock, 
  MapPin, 
  Phone, 
  User, 
  Plus,
  Filter,
  RefreshCw,
  CheckCircle,
  XCircle,
  Heart,
  Zap
} from 'lucide-react';

const EmergencyAlerts = () => {
  const [alerts, setAlerts] = useState([]);
  const [filter, setFilter] = useState('all');
  const [showNewAlertForm, setShowNewAlertForm] = useState(false);

  // Mock emergency alerts data
  const mockAlerts = [
    {
      id: 1,
      type: 'cardiac',
      severity: 'critical',
      title: 'Cardiac Arrest - ICU Room 12',
      description: 'Patient experiencing cardiac arrest, immediate response required',
      location: 'ICU - Room 12',
      timestamp: '2024-01-20T14:25:00',
      status: 'active',
      respondingTeam: ['Dr. Smith', 'Nurse Johnson', 'RT Williams'],
      patientId: 'P045',
      patientName: 'Robert Chen',
      vitals: {
        heartRate: 0,
        bloodPressure: 'Undetectable',
        oxygenSaturation: 85
      }
    },
    {
      id: 2,
      type: 'trauma',
      severity: 'high',
      title: 'Multi-Vehicle Accident - 4 Patients Incoming',
      description: 'ETA 8 minutes, prepare trauma bay 1 & 2',
      location: 'Emergency Department',
      timestamp: '2024-01-20T14:18:00',
      status: 'incoming',
      respondingTeam: ['Dr. Martinez', 'Dr. Lee', 'Trauma Team Alpha'],
      estimatedArrival: '2024-01-20T14:33:00'
    },
    {
      id: 3,
      type: 'fire',
      severity: 'medium',
      title: 'Fire Alarm - West Wing 3rd Floor',
      description: 'Smoke detected in storage room, evacuation protocol initiated',
      location: 'West Wing - 3rd Floor',
      timestamp: '2024-01-20T13:45:00',
      status: 'resolved',
      respondingTeam: ['Security Team', 'Maintenance'],
      resolvedAt: '2024-01-20T14:02:00'
    },
    {
      id: 4,
      type: 'medical',
      severity: 'high',
      title: 'Severe Allergic Reaction - Room 205',
      description: 'Patient experiencing anaphylaxis, epinephrine administered',
      location: 'Medical Ward - Room 205',
      timestamp: '2024-01-20T13:30:00',
      status: 'stabilized',
      respondingTeam: ['Dr. Brown', 'Nurse Davis'],
      patientId: 'P032',
      patientName: 'Sarah Wilson'
    }
  ];

  useEffect(() => {
    setAlerts(mockAlerts);
  }, []);

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-500 text-white';
      case 'high':
        return 'bg-orange-500 text-white';
      case 'medium':
        return 'bg-yellow-500 text-white';
      case 'low':
        return 'bg-blue-500 text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'incoming':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'stabilized':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'resolved':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'cardiac':
        return Heart;
      case 'trauma':
        return AlertTriangle;
      case 'fire':
        return Zap;
      case 'medical':
        return User;
      default:
        return AlertTriangle;
    }
  };

  const filteredAlerts = alerts.filter(alert => {
    if (filter === 'all') return true;
    if (filter === 'active') return alert.status === 'active' || alert.status === 'incoming';
    return alert.status === filter;
  });

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const getTimeAgo = (timestamp) => {
    const now = new Date();
    const alertTime = new Date(timestamp);
    const diffMinutes = Math.floor((now - alertTime) / (1000 * 60));
    
    if (diffMinutes < 1) return 'Just now';
    if (diffMinutes < 60) return `${diffMinutes}m ago`;
    const diffHours = Math.floor(diffMinutes / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    return alertTime.toLocaleDateString();
  };

  return (
    <Layout 
      title="Emergency Alert System" 
      subtitle="Real-time emergency monitoring and incident management"
    >
      {/* Alert Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Alerts</p>
              <p className="text-3xl font-bold text-red-600">
                {alerts.filter(a => a.status === 'active').length}
              </p>
            </div>
            <AlertTriangle className="h-8 w-8 text-red-500" />
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Incoming</p>
              <p className="text-3xl font-bold text-orange-600">
                {alerts.filter(a => a.status === 'incoming').length}
              </p>
            </div>
            <Clock className="h-8 w-8 text-orange-500" />
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Resolved Today</p>
              <p className="text-3xl font-bold text-green-600">
                {alerts.filter(a => a.status === 'resolved').length}
              </p>
            </div>
            <CheckCircle className="h-8 w-8 text-green-500" />
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Response Time</p>
              <p className="text-3xl font-bold text-blue-600">2.3m</p>
              <p className="text-xs text-gray-500">Average today</p>
            </div>
            <RefreshCw className="h-8 w-8 text-blue-500" />
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 space-y-4 sm:space-y-0">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Filter className="h-5 w-5 text-gray-400" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Alerts</option>
              <option value="active">Active Only</option>
              <option value="incoming">Incoming</option>
              <option value="stabilized">Stabilized</option>
              <option value="resolved">Resolved</option>
            </select>
          </div>
          
          <button className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:text-gray-900 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors">
            <RefreshCw className="h-4 w-4" />
            <span>Refresh</span>
          </button>
        </div>

        <button
          onClick={() => setShowNewAlertForm(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
        >
          <Plus className="h-4 w-4" />
          <span>New Emergency Alert</span>
        </button>
      </div>

      {/* Emergency Alerts List */}
      <div className="space-y-4">
        {filteredAlerts.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
            <AlertTriangle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No Emergency Alerts</h3>
            <p className="text-gray-600">
              {filter === 'all' ? 'No emergency alerts at this time.' : `No ${filter} alerts found.`}
            </p>
          </div>
        ) : (
          filteredAlerts.map((alert) => {
            const TypeIcon = getTypeIcon(alert.type);
            return (
              <div
                key={alert.id}
                className={`bg-white rounded-lg shadow-sm border-l-4 ${
                  alert.severity === 'critical' ? 'border-red-500' :
                  alert.severity === 'high' ? 'border-orange-500' :
                  alert.severity === 'medium' ? 'border-yellow-500' :
                  'border-blue-500'
                } p-6`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className={`p-2 rounded-full ${getSeverityColor(alert.severity)}`}>
                      <TypeIcon className="h-6 w-6" />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">{alert.title}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(alert.status)}`}>
                          {alert.status.toUpperCase()}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(alert.severity)}`}>
                          {alert.severity.toUpperCase()}
                        </span>
                      </div>
                      
                      <p className="text-gray-700 mb-3">{alert.description}</p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                        <div className="flex items-center space-x-2">
                          <MapPin className="h-4 w-4 text-gray-400" />
                          <span className="text-gray-600">{alert.location}</span>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-gray-400" />
                          <span className="text-gray-600">
                            {formatTime(alert.timestamp)} ({getTimeAgo(alert.timestamp)})
                          </span>
                        </div>
                        
                        {alert.patientId && (
                          <div className="flex items-center space-x-2">
                            <User className="h-4 w-4 text-gray-400" />
                            <span className="text-gray-600">
                              {alert.patientName} (ID: {alert.patientId})
                            </span>
                          </div>
                        )}
                      </div>
                      
                      {alert.respondingTeam && (
                        <div className="mt-3">
                          <span className="text-sm font-medium text-gray-700">Responding Team: </span>
                          <span className="text-sm text-gray-600">
                            {alert.respondingTeam.join(', ')}
                          </span>
                        </div>
                      )}
                      
                      {alert.vitals && (
                        <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                          <span className="text-sm font-medium text-gray-700 block mb-2">Current Vitals:</span>
                          <div className="grid grid-cols-3 gap-4 text-sm">
                            <div>
                              <span className="text-gray-600">HR: </span>
                              <span className="font-medium">{alert.vitals.heartRate} bpm</span>
                            </div>
                            <div>
                              <span className="text-gray-600">BP: </span>
                              <span className="font-medium">{alert.vitals.bloodPressure}</span>
                            </div>
                            <div>
                              <span className="text-gray-600">O2: </span>
                              <span className="font-medium">{alert.vitals.oxygenSaturation}%</span>
                            </div>
                          </div>
                        </div>
                      )}
                      
                      {alert.estimatedArrival && (
                        <div className="mt-3 p-3 bg-orange-50 rounded-lg">
                          <span className="text-sm font-medium text-orange-800">
                            ETA: {formatTime(alert.estimatedArrival)}
                          </span>
                        </div>
                      )}
                      
                      {alert.resolvedAt && (
                        <div className="mt-3 p-3 bg-green-50 rounded-lg">
                          <span className="text-sm font-medium text-green-800">
                            Resolved at: {formatTime(alert.resolvedAt)}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex flex-col space-y-2 ml-4">
                    {alert.status === 'active' && (
                      <>
                        <button className="px-3 py-1 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition-colors">
                          Respond
                        </button>
                        <button className="px-3 py-1 bg-green-600 text-white text-sm rounded-md hover:bg-green-700 transition-colors">
                          Stabilize
                        </button>
                      </>
                    )}
                    
                    {alert.status === 'incoming' && (
                      <button className="px-3 py-1 bg-orange-600 text-white text-sm rounded-md hover:bg-orange-700 transition-colors">
                        Prepare
                      </button>
                    )}
                    
                    {alert.status === 'stabilized' && (
                      <button className="px-3 py-1 bg-green-600 text-white text-sm rounded-md hover:bg-green-700 transition-colors">
                        Resolve
                      </button>
                    )}
                    
                    <button className="px-3 py-1 border border-gray-300 text-gray-700 text-sm rounded-md hover:bg-gray-50 transition-colors">
                      Details
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Emergency Intake Form Modal */}
      {showNewAlertForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">New Emergency Alert</h2>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Alert Type</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="">Select Type</option>
                    <option value="cardiac">Cardiac Emergency</option>
                    <option value="trauma">Trauma</option>
                    <option value="fire">Fire/Evacuation</option>
                    <option value="medical">Medical Emergency</option>
                    <option value="security">Security Incident</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Severity Level</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="">Select Severity</option>
                    <option value="critical">Critical</option>
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                </div>
              </div>
              
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Alert Title</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Brief description of the emergency"
                />
              </div>
              
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Specific location (room, department, etc.)"
                />
              </div>
              
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  rows="4"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Detailed description of the emergency situation"
                />
              </div>
              
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setShowNewAlertForm(false)}
                  className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setShowNewAlertForm(false);
                    // In real app, would submit the form data
                    alert('Emergency alert created successfully!');
                  }}
                  className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
                >
                  Create Alert
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default EmergencyAlerts;
