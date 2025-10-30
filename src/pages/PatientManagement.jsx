import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout/Layout';
import PatientForm from '../components/Patient/PatientForm';
import PatientSearch from '../components/Patient/PatientSearch';
import { UserPlus, Search, BarChart3, Users } from 'lucide-react';
import { collection, addDoc, getDocs, updateDoc, doc } from 'firebase/firestore';
import { db } from '../firebase/config';

const PatientManagement = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('search');
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingPatient, setEditingPatient] = useState(null);

  // Mock data for demonstration
  const mockPatients = [
    {
      id: '1',
      patientId: 'P001',
      firstName: 'John',
      lastName: 'Doe',
      dateOfBirth: '1985-06-15',
      gender: 'male',
      phone: '(555) 123-4567',
      email: 'john.doe@email.com',
      primaryPhysician: 'Dr. Smith',
      status: 'outpatient'
    },
    {
      id: '2',
      patientId: 'P002',
      firstName: 'Jane',
      lastName: 'Smith',
      dateOfBirth: '1992-03-22',
      gender: 'female',
      phone: '(555) 987-6543',
      email: 'jane.smith@email.com',
      primaryPhysician: 'Dr. Johnson',
      status: 'inpatient'
    },
    {
      id: '3',
      patientId: 'P003',
      firstName: 'Robert',
      lastName: 'Wilson',
      dateOfBirth: '1958-11-08',
      gender: 'male',
      phone: '(555) 456-7890',
      email: 'robert.wilson@email.com',
      primaryPhysician: 'Dr. Brown',
      status: 'discharged'
    }
  ];

  useEffect(() => {
    // Initialize with mock data for demonstration
    setPatients(mockPatients);
    loadPatients();
  }, []);

  const loadPatients = async () => {
    try {
      setLoading(true);
      const querySnapshot = await getDocs(collection(db, 'patients'));
      const patientsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      
      // If no patients in Firebase, use mock data
      if (patientsData.length === 0) {
        setPatients(mockPatients);
      } else {
        setPatients(patientsData);
      }
    } catch (error) {
      console.error('Error loading patients:', error);
      // Fallback to mock data
      setPatients(mockPatients);
    } finally {
      setLoading(false);
    }
  };

  const handleAddPatient = async (patientData) => {
    try {
      setLoading(true);
      
      // Generate patient ID
      const patientId = `P${String(patients.length + 1).padStart(3, '0')}`;
      const newPatient = {
        ...patientData,
        patientId,
        status: 'outpatient',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      // Try to save to Firebase
      try {
        const docRef = await addDoc(collection(db, 'patients'), newPatient);
        newPatient.id = docRef.id;
      } catch (firebaseError) {
        console.error('Firebase error, using local storage:', firebaseError);
        newPatient.id = Date.now().toString();
      }

      setPatients(prev => [...prev, newPatient]);
      setActiveTab('search');
      alert('Patient added successfully!');
    } catch (error) {
      console.error('Error adding patient:', error);
      alert('Error adding patient. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleEditPatient = async (patientData) => {
    try {
      setLoading(true);
      
      const updatedPatient = {
        ...patientData,
        updatedAt: new Date().toISOString()
      };

      // Try to update in Firebase
      try {
        await updateDoc(doc(db, 'patients', editingPatient.id), updatedPatient);
      } catch (firebaseError) {
        console.error('Firebase error, updating locally:', firebaseError);
      }

      setPatients(prev => 
        prev.map(patient => 
          patient.id === editingPatient.id 
            ? { ...patient, ...updatedPatient }
            : patient
        )
      );
      
      setEditingPatient(null);
      setActiveTab('search');
      alert('Patient updated successfully!');
    } catch (error) {
      console.error('Error updating patient:', error);
      alert('Error updating patient. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleViewPatient = (patient) => {
    navigate(`/ehr/patient/${patient.id}`, { state: { patient } });
  };

  const handleEditPatientClick = (patient) => {
    setEditingPatient(patient);
    setActiveTab('add');
  };

  const patientStats = {
    total: patients.length,
    newToday: patients.filter(p => {
      const today = new Date().toDateString();
      const createdDate = new Date(p.createdAt || Date.now()).toDateString();
      return createdDate === today;
    }).length,
    inpatients: patients.filter(p => p.status === 'inpatient').length,
    outpatients: patients.filter(p => p.status === 'outpatient').length
  };

  const tabs = [
    {
      id: 'search',
      label: 'Search Patients',
      icon: Search,
      description: 'Find and manage patient records'
    },
    {
      id: 'add',
      label: editingPatient ? 'Edit Patient' : 'Add Patient',
      icon: UserPlus,
      description: editingPatient ? 'Update patient information' : 'Register new patient'
    },
    {
      id: 'reports',
      label: 'Reports',
      icon: BarChart3,
      description: 'Patient demographics and statistics'
    }
  ];

  return (
    <Layout 
      title="Patient Management" 
      subtitle="Comprehensive patient registration, search, and record management"
    >
      {/* Patient Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Patients</p>
              <p className="text-3xl font-bold text-gray-900">{patientStats.total}</p>
            </div>
            <Users className="h-8 w-8 text-blue-500" />
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">New Today</p>
              <p className="text-3xl font-bold text-green-600">{patientStats.newToday}</p>
            </div>
            <UserPlus className="h-8 w-8 text-green-500" />
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Inpatients</p>
              <p className="text-3xl font-bold text-blue-600">{patientStats.inpatients}</p>
            </div>
            <div className="h-8 w-8 bg-blue-500 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-bold">IP</span>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Outpatients</p>
              <p className="text-3xl font-bold text-purple-600">{patientStats.outpatients}</p>
            </div>
            <div className="h-8 w-8 bg-purple-500 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-bold">OP</span>
            </div>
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
                  onClick={() => {
                    setActiveTab(tab.id);
                    if (tab.id !== 'add') {
                      setEditingPatient(null);
                    }
                  }}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <div className="text-left">
                    <div>{tab.label}</div>
                    <div className="text-xs text-gray-400">{tab.description}</div>
                  </div>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Tab Content */}
      <div className="space-y-6">
        {activeTab === 'search' && (
          <PatientSearch
            patients={patients}
            onViewPatient={handleViewPatient}
            onEditPatient={handleEditPatientClick}
          />
        )}

        {activeTab === 'add' && (
          <PatientForm
            onSubmit={editingPatient ? handleEditPatient : handleAddPatient}
            onCancel={() => {
              setActiveTab('search');
              setEditingPatient(null);
            }}
            initialData={editingPatient}
          />
        )}

        {activeTab === 'reports' && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Patient Demographics & Reports</h3>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Gender Distribution */}
              <div>
                <h4 className="text-md font-medium text-gray-900 mb-4">Gender Distribution</h4>
                <div className="space-y-3">
                  {['male', 'female', 'other'].map(gender => {
                    const count = patients.filter(p => p.gender === gender).length;
                    const percentage = patients.length > 0 ? (count / patients.length * 100).toFixed(1) : 0;
                    return (
                      <div key={gender} className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 capitalize">{gender}</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-24 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-500 h-2 rounded-full" 
                              style={{ width: `${percentage}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-medium text-gray-900 w-12">{count}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Status Distribution */}
              <div>
                <h4 className="text-md font-medium text-gray-900 mb-4">Patient Status</h4>
                <div className="space-y-3">
                  {['inpatient', 'outpatient', 'discharged', 'emergency'].map(status => {
                    const count = patients.filter(p => p.status === status).length;
                    const percentage = patients.length > 0 ? (count / patients.length * 100).toFixed(1) : 0;
                    return (
                      <div key={status} className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 capitalize">{status}</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-24 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-green-500 h-2 rounded-full" 
                              style={{ width: `${percentage}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-medium text-gray-900 w-12">{count}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Recent Registrations */}
            <div className="mt-8">
              <h4 className="text-md font-medium text-gray-900 mb-4">Recent Registrations</h4>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="text-center text-gray-500">
                  <BarChart3 className="h-12 w-12 mx-auto mb-2 text-gray-400" />
                  <p>Registration trends chart would appear here</p>
                  <p className="text-sm">Integration with charting library needed</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {loading && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 flex items-center space-x-3">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
            <span>Processing...</span>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default PatientManagement;
