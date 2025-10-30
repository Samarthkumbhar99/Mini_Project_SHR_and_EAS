import React, { useState, useEffect } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import Layout from '../components/Layout/Layout';
import { 
  Heart, 
  Thermometer, 
  Activity, 
  Pill, 
  FileText, 
  Calendar, 
  AlertCircle,
  Plus,
  Edit,
  Download
} from 'lucide-react';

const EHRDashboard = () => {
  const { patientId } = useParams();
  const location = useLocation();
  const [selectedPatient, setSelectedPatient] = useState(location.state?.patient || null);
  const [activeTab, setActiveTab] = useState('overview');

  // Mock patient data for demonstration
  const mockPatientData = {
    id: patientId || '1',
    patientId: 'P001',
    firstName: 'John',
    lastName: 'Doe',
    dateOfBirth: '1985-06-15',
    gender: 'male',
    phone: '(555) 123-4567',
    email: 'john.doe@email.com',
    address: '123 Main St, City, State 12345',
    emergencyContact: 'Jane Doe - (555) 987-6543',
    primaryPhysician: 'Dr. Smith',
    status: 'inpatient',
    room: '204A',
    admissionDate: '2024-01-15',
    vitals: {
      heartRate: 72,
      bloodPressure: '120/80',
      temperature: 98.6,
      oxygenSaturation: 98,
      respiratoryRate: 16,
      lastUpdated: '2024-01-20 14:30'
    },
    medications: [
      {
        id: 1,
        name: 'Lisinopril',
        dosage: '10mg',
        frequency: 'Once daily',
        startDate: '2024-01-15',
        prescribedBy: 'Dr. Smith',
        status: 'active'
      },
      {
        id: 2,
        name: 'Metformin',
        dosage: '500mg',
        frequency: 'Twice daily',
        startDate: '2024-01-10',
        prescribedBy: 'Dr. Johnson',
        status: 'active'
      }
    ],
    labResults: [
      {
        id: 1,
        test: 'Complete Blood Count',
        date: '2024-01-19',
        status: 'completed',
        results: 'Normal ranges',
        orderedBy: 'Dr. Smith'
      },
      {
        id: 2,
        test: 'Blood Glucose',
        date: '2024-01-20',
        status: 'pending',
        results: 'Awaiting results',
        orderedBy: 'Dr. Smith'
      }
    ],
    progressNotes: [
      {
        id: 1,
        date: '2024-01-20',
        time: '09:00',
        provider: 'Dr. Smith',
        type: 'Progress Note',
        content: 'Patient showing improvement. Vital signs stable. Continue current treatment plan.'
      },
      {
        id: 2,
        date: '2024-01-19',
        time: '15:30',
        provider: 'Nurse Johnson',
        type: 'Nursing Note',
        content: 'Patient ambulating well. No complaints of pain. Medications administered as scheduled.'
      }
    ]
  };

  useEffect(() => {
    if (!selectedPatient && patientId) {
      // In a real app, fetch patient data from Firebase
      setSelectedPatient(mockPatientData);
    }
  }, [patientId]);

  if (!selectedPatient) {
    return (
      <Layout title="EHR/EMR Dashboard" subtitle="Electronic Health Records Management">
        <div className="text-center py-12">
          <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Patient Selected</h3>
          <p className="text-gray-600">Please select a patient from the Patient Management dashboard.</p>
        </div>
      </Layout>
    );
  }

  const calculateAge = (dateOfBirth) => {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    
    return age;
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Activity },
    { id: 'vitals', label: 'Vitals', icon: Heart },
    { id: 'medications', label: 'Medications', icon: Pill },
    { id: 'labs', label: 'Lab Results', icon: FileText },
    { id: 'notes', label: 'Progress Notes', icon: Edit }
  ];

  return (
    <Layout 
      title={`${selectedPatient.firstName} ${selectedPatient.lastName}`}
      subtitle={`Patient ID: ${selectedPatient.patientId} • Room: ${selectedPatient.room || 'N/A'}`}
    >
      {/* Patient Header Card */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center space-x-4">
            <div className="h-16 w-16 bg-blue-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xl font-bold">
                {selectedPatient.firstName[0]}{selectedPatient.lastName[0]}
              </span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {selectedPatient.firstName} {selectedPatient.lastName}
              </h2>
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mt-1">
                <span>{calculateAge(selectedPatient.dateOfBirth)} years old</span>
                <span className="capitalize">{selectedPatient.gender}</span>
                <span>{selectedPatient.phone}</span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  selectedPatient.status === 'inpatient' ? 'bg-blue-100 text-blue-800' :
                  selectedPatient.status === 'outpatient' ? 'bg-green-100 text-green-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {selectedPatient.status}
                </span>
              </div>
            </div>
          </div>
          <div className="mt-4 lg:mt-0 flex space-x-2">
            <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors flex items-center space-x-2">
              <Plus className="h-4 w-4" />
              <span>Add Note</span>
            </button>
            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors flex items-center space-x-2">
              <Download className="h-4 w-4" />
              <span>Export</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="mb-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Tab Content */}
      <div className="space-y-6">
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Current Vitals */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Current Vitals</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Heart Rate</span>
                  <span className="font-semibold">{selectedPatient.vitals.heartRate} bpm</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Blood Pressure</span>
                  <span className="font-semibold">{selectedPatient.vitals.bloodPressure} mmHg</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Temperature</span>
                  <span className="font-semibold">{selectedPatient.vitals.temperature}°F</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">O2 Saturation</span>
                  <span className="font-semibold">{selectedPatient.vitals.oxygenSaturation}%</span>
                </div>
                <div className="text-xs text-gray-500 pt-2 border-t">
                  Last updated: {selectedPatient.vitals.lastUpdated}
                </div>
              </div>
            </div>

            {/* Active Medications */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Active Medications</h3>
              <div className="space-y-3">
                {selectedPatient.medications.filter(med => med.status === 'active').map(medication => (
                  <div key={medication.id} className="border-l-4 border-blue-500 pl-3">
                    <div className="font-medium text-gray-900">{medication.name}</div>
                    <div className="text-sm text-gray-600">{medication.dosage} - {medication.frequency}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Lab Results */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Lab Results</h3>
              <div className="space-y-3">
                {selectedPatient.labResults.slice(0, 3).map(lab => (
                  <div key={lab.id} className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-gray-900">{lab.test}</div>
                      <div className="text-sm text-gray-600">{lab.date}</div>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      lab.status === 'completed' ? 'bg-green-100 text-green-800' :
                      lab.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {lab.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'vitals' && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Vital Signs Monitoring</h3>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                Record New Vitals
              </button>
            </div>
            
            {/* Vital Signs Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="text-center p-4 border border-gray-200 rounded-lg">
                <Heart className="h-8 w-8 text-red-500 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">{selectedPatient.vitals.heartRate}</div>
                <div className="text-sm text-gray-600">Heart Rate (bpm)</div>
              </div>
              
              <div className="text-center p-4 border border-gray-200 rounded-lg">
                <Activity className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">{selectedPatient.vitals.bloodPressure}</div>
                <div className="text-sm text-gray-600">Blood Pressure</div>
              </div>
              
              <div className="text-center p-4 border border-gray-200 rounded-lg">
                <Thermometer className="h-8 w-8 text-orange-500 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">{selectedPatient.vitals.temperature}°F</div>
                <div className="text-sm text-gray-600">Temperature</div>
              </div>
              
              <div className="text-center p-4 border border-gray-200 rounded-lg">
                <div className="h-8 w-8 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-white text-sm font-bold">O2</span>
                </div>
                <div className="text-2xl font-bold text-gray-900">{selectedPatient.vitals.oxygenSaturation}%</div>
                <div className="text-sm text-gray-600">O2 Saturation</div>
              </div>
            </div>

            {/* Vitals Chart Placeholder */}
            <div className="bg-gray-50 rounded-lg p-8 text-center">
              <Activity className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h4 className="text-lg font-medium text-gray-900 mb-2">Vitals Trend Chart</h4>
              <p className="text-gray-600">Historical vital signs chart would appear here</p>
            </div>
          </div>
        )}

        {activeTab === 'medications' && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Medication Management</h3>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                Prescribe Medication
              </button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Medication</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Dosage</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Frequency</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Start Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Prescribed By</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {selectedPatient.medications.map(medication => (
                    <tr key={medication.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">
                        {medication.name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                        {medication.dosage}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                        {medication.frequency}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                        {medication.startDate}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                        {medication.prescribedBy}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          medication.status === 'active' ? 'bg-green-100 text-green-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {medication.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'labs' && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Laboratory Results</h3>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                Order Lab Test
              </button>
            </div>
            
            <div className="space-y-4">
              {selectedPatient.labResults.map(lab => (
                <div key={lab.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-900">{lab.test}</h4>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      lab.status === 'completed' ? 'bg-green-100 text-green-800' :
                      lab.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {lab.status}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600 mb-1">
                    Ordered by: {lab.orderedBy} • Date: {lab.date}
                  </div>
                  <div className="text-sm text-gray-900">
                    {lab.results}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'notes' && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Progress Notes & Treatment Plans</h3>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                Add Progress Note
              </button>
            </div>
            
            <div className="space-y-4">
              {selectedPatient.progressNotes.map(note => (
                <div key={note.id} className="border-l-4 border-blue-500 pl-4 py-3">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-gray-900">{note.provider}</span>
                      <span className="text-sm text-gray-500">•</span>
                      <span className="text-sm text-gray-600">{note.type}</span>
                    </div>
                    <span className="text-sm text-gray-500">
                      {note.date} at {note.time}
                    </span>
                  </div>
                  <p className="text-gray-700">{note.content}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default EHRDashboard;
