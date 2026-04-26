import { useState } from 'react';
import axios from 'axios';

function StudentForm({ onStudentAdded }) {
    const [name, setName] = useState('');
    const [studentID, setStudentID] = useState('');
    const [course, setCourse] = useState('');
    const [age, setAge] = useState('');

const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        // මේ පේළිය හරියටම මෙහෙම තියෙනවාද බලන්න (විශේෂයෙන් URL එක)
        await axios.post('http://localhost:8000/students/add', {
            name,
            studentID,
            course,
            age
        });

        alert("Student Added Successfully! ✅");
        onStudentAdded(); // ලැයිස්තුව refresh කිරීමට
        
        // Form එක clear කිරීම
        setName(''); setStudentID(''); setCourse(''); setAge('');
    } catch (err) {
        console.error("Error adding student:", err);
        alert("Error adding student. Please check the console.");
    }
};

return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
            <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required /><br/>
            <input type="text" placeholder="Student ID" value={studentID} onChange={(e) => setStudentID(e.target.value)} required /><br/>
            <input type="text" placeholder="Course" value={course} onChange={(e) => setCourse(e.target.value)} required /><br/>
            <input type="number" placeholder="Age" value={age} onChange={(e) => setAge(e.target.value)} required /><br/>
            <button type="submit">Add Student</button>
        </form>
    );
}

export default StudentForm;