
function StudentList({ students }) {
  return (
    <div style={{ marginTop: '20px' }}>
      <h3>Registered Students</h3>
      
      {/* 1. ආරක්ෂිතව පරීක්ෂා කිරීම (Optional Chaining) */}
      {students && students.length > 0 ? (
        <ul style={{ listStyleType: 'none', padding: 0 }}>
          {students.map((student, index) => (
            <li key={student._id || index} style={{ 
              backgroundColor: '#fff', 
              margin: '10px 0', 
              padding: '10px', 
              borderRadius: '5px',
              border: '1px solid #ddd',
              textAlign: 'left'
            }}>
              <strong>{student.name}</strong> - {student.course} 
              <span style={{ color: '#888', fontSize: '0.9em' }}> (Age: {student.age})</span>
            </li>
          ))}
        </ul>
      ) : (
        // 2. දත්ත නැති විට පෙන්වන පණිවිඩය
        <p style={{ color: '#666' }}>No students found in the records.</p>
      )}
    </div>
  );
}

export default StudentList;
