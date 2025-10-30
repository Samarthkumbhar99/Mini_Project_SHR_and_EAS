# Hospital Management System

A comprehensive hospital management application built with React, Tailwind CSS, and Firebase. This system provides four main dashboards for efficient hospital operations management.

## Features

### 🏥 Main Administrator Dashboard
- **KPI Monitoring**: Real-time bed occupancy, patient count, revenue tracking, and staff metrics
- **Operational Widgets**: Patient statistics, financial overview, and resource management
- **Quick Actions**: Direct access to patient registration, search, and emergency entry
- **Clinical Performance**: Common diagnoses tracking and recent alerts monitoring

### 👥 Patient Management Dashboard
- **Patient Registration**: Comprehensive patient intake with personal, emergency contact, insurance, and medical information
- **Advanced Search**: Multi-filter patient search with real-time results
- **Patient Records**: View and edit patient information with secure authentication
- **Demographics & Reports**: Visual analytics of patient demographics and registration trends

### 📋 EHR/EMR Dashboard (Electronic Health Records)
- **Patient Overview**: Complete patient profile with vital signs, medications, and lab results
- **Vital Signs Monitoring**: Real-time vital signs tracking with historical trends
- **Medication Management**: Active prescriptions, dosages, and medication history
- **Lab Results**: Laboratory test ordering and results management
- **Progress Notes**: Clinical documentation and treatment plans

### 🚨 Emergency Alert System
- **Real-time Alerts**: Live emergency notifications with severity levels
- **Incident Management**: Emergency response coordination and team assignment
- **Alert Types**: Cardiac, trauma, fire, medical, and security incidents
- **Response Tracking**: Monitor response times and resolution status

## Technology Stack

- **Frontend**: React 18 with Vite
- **Styling**: Tailwind CSS for responsive design
- **Routing**: React Router DOM for navigation
- **Icons**: Lucide React for consistent iconography
- **Charts**: Recharts for data visualization
- **Backend**: Firebase (Firestore, Authentication, Storage)
- **State Management**: React Context API

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Firebase Configuration**
   - Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Authentication and Firestore Database
   - Copy your Firebase config and update `src/firebase/config.js`

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Access the application**
   - Open [http://localhost:5173](http://localhost:5173) in your browser
   - Use demo credentials or the "Continue with Demo" button

## Demo Access

For testing purposes, you can use:
- **Email**: admin@hospital.com
- **Password**: admin123
- Or click "Continue with Demo" on the login page

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## License

This project is licensed under the MIT License.

---

**Hospital Management System** - Streamlining healthcare operations with modern technology.
