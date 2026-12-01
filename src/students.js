function addStudent(students, student) {
  const name = String(student.name || '').trim();
  const rollNo = String(student.rollNo || '').trim();
  const course = String(student.course || '').trim();

  if (!name || !rollNo || !course) {
    throw new Error('Name, roll number and course are required.');
  }

  const nextId = students.length
    ? Math.max(...students.map((item) => item.id)) + 1
    : 1;

  const newStudent = { id: nextId, name, rollNo, course };
  return [...students, newStudent];
}

function removeStudent(students, id) {
  return students.filter((student) => student.id !== Number(id));
}

module.exports = { addStudent, removeStudent };

const = ;