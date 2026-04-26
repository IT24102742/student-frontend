
import { useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';
import './App.css';

function App() {
  const [students, setStudents] = useState([]);

  // 1. useCallback භාවිතයෙන් function එක wrap කිරීම (ESLint warning එක නැති වීමට)
  const fetchStudents = useCallback(async () => {
    try {
      const res = await axios.get('http://localhost:8000/students');
      setStudents(res.data);
    } catch (err) {
      console.error("Error fetching students:", err);
    }
  }, []);

  // 2. Component එක Load වන විට පමණක් දත්ත ලබා ගැනීම
  useEffect(() => {
    const loadStudents = async () => {
      await fetchStudents();
    };

    void loadStudents();
  }, [fetchStudents]);

  return (
    <div style={{ maxWidth: '800px', margin: '2rem auto', textAlign: 'center', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ color: '#2c3e50' }}>🎓 Student Record Manager</h1>

      {/* 3. අලුත් ශිෂ්‍යයෙක් ඇතුළත් කරන Form එක */}
      <div style={{ backgroundColor: '#f9f9f9', padding: '20px', borderRadius: '10px', marginBottom: '20px' }}>
        <StudentForm onStudentAdded={fetchStudents} />
      </div>

      <hr style={{ border: '1px solid #eee' }} />

      {/* 4. ශිෂ්‍ය ලැයිස්තුව පෙන්වන කොටස */}
      <h2 style={{ color: '#34495e' }}>Registered Students</h2>

      {students.length > 0 ? (
        <StudentList students={students} onRefresh={fetchStudents} />
      ) : (
        <div style={{ padding: '20px', color: '#7f8c8d' }}>
          <p>No records found in the database. Please add a student to see the list.</p>
        </div>
      )}
    </div>
  );
}

export default App;
