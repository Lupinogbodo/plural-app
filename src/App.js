import './index.css';
import React, { useState } from 'react';
import { Search, User, Plus, X, Camera, ChevronDown, Filter, AlertCircle } from 'lucide-react';

const generateMockAppointments = () => [
  { id: 1, patientName: 'Akpopodion Endurance', patientCode: 'HOSP#9384756', gender: 'Male', age: '21yrs', clinic: 'Neurology', walletBalance: 120000, time: '11:30 AM', date: '22 Sep 2025', status: 'Processing', hasInvoice: false },
  { id: 2, patientName: 'Boluwatife Olusola', patientCode: 'HOSP#7654321', gender: 'Female', age: '30yrs', clinic: 'Ear, Nose & Throat', walletBalance: 230500, time: '05:30 PM', date: '22 Sep 2025', status: 'Not arrived', hasInvoice: false },
  { id: 3, patientName: 'Arlie Mertz', patientCode: 'HOSP#6354892', gender: 'Female', age: '23days', clinic: 'Neurology', walletBalance: 90000, time: '03:45 PM', date: '22 Sep 2025', status: 'Awaiting vitals', hasInvoice: true },
  { id: 4, patientName: 'Akuchi Amadi', patientCode: 'HOSP#9876532', gender: 'Female', age: '11mths', clinic: 'Accident & Emergency', walletBalance: 100000, time: '02:00 PM', date: '22 Sep 2025', status: 'Not arrived', hasInvoice: false },
  { id: 5, patientName: 'Omolola Bakare', patientCode: 'HOSP#3456789', gender: 'Female', age: '26yrs', clinic: 'Accident & Emergency', walletBalance: 180000, time: '01:15 PM', date: '22 Sep 2025', status: 'Awaiting doctor', hasInvoice: true },
];

const clinics = ['Neurology', 'Ear, Nose & Throat', 'Accident & Emergency', 'Cardiology', 'Gastroenterology', 'Renal'];

const statusColors = {
  'Processing': 'status processing',
  'Not arrived': 'status not-arrived',
  'Awaiting vitals': 'status awaiting-vitals',
  'Awaiting doctor': 'status awaiting-doctor',
  'Seen doctor': 'status seen-doctor',
  'Admitted to ward': 'status admitted',
  'Transferred to A&E': 'status transferred'
};

const App = () => {
  const [appointments, setAppointments] = useState(generateMockAppointments());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClinic, setSelectedClinic] = useState('All clinics');
  const [showAddPatient, setShowAddPatient] = useState(false);
  const [showCreateAppointment, setShowCreateAppointment] = useState(false);

  const filteredAppointments = appointments.filter(apt => {
    const matchesSearch = apt.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         apt.patientCode.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesClinic = selectedClinic === 'All clinics' || apt.clinic === selectedClinic;
    return matchesSearch && matchesClinic;
  });

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-left">
          <div className="brand">
            <div className="brand-icon">P</div>
            <span className="brand-name">Plural</span>
          </div>
          <div className="header-time">22 September <span>09:34 AM</span></div>
        </div>
        <div className="header-right">
          <span>Hi Mr Daniel</span>
          <div className="user-icon"><User size={18} /></div>
        </div>
      </header>

      {/* Main Content */}
      <main className="content">
        <div className="toolbar">
          <div className="search-box">
            <Search className="search-icon" size={20} />
            <input
              type="text"
              placeholder="Find patient"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="actions">
            <button className="btn primary" onClick={() => setShowAddPatient(true)}>
              <Plus size={20} /> Add new patient
            </button>
            <button className="btn primary" onClick={() => setShowCreateAppointment(true)}>
              <Plus size={20} /> Create appointment
            </button>
          </div>
        </div>

        {/* Appointments Table */}
        <div className="table-container">
          <div className="table-header">
            <h2>Appointments</h2>
            <div className="filters">
              <select value={selectedClinic} onChange={(e) => setSelectedClinic(e.target.value)}>
                <option>All clinics</option>
                {clinics.map(c => <option key={c}>{c}</option>)}
              </select>
              <button className="filter-btn"><Filter size={16}/> Sort by</button>
            </div>
          </div>

          <table className="appointments-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Patient information</th>
                <th>Clinic</th>
                <th>Wallet bal. (₦)</th>
                <th>Time/Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAppointments.map((apt, index) => (
                <tr key={apt.id}>
                  <td>{index + 1}</td>
                  <td>
                    <div className="patient-info">
                      <div className="avatar"><User size={20} /></div>
                      <div>
                        <div className="name">{apt.patientName}</div>
                        <div className="sub">{apt.patientCode} • {apt.gender} • {apt.age}</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="clinic-tag">{apt.clinic}</span></td>
                  <td>₦{apt.walletBalance.toLocaleString()}</td>
                  <td><div>{apt.time}</div><div className="sub">{apt.date}</div></td>
                  <td><span className={statusColors[apt.status]}>{apt.status}</span></td>
                  <td>
                    <button className="link-btn">Create invoice</button>
                    <button className="icon-btn"><ChevronDown size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default App;
