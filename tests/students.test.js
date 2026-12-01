const test = require('node:test');
const assert = require('node:assert/strict');
const { addStudent, removeStudent } = require('../src/students');

test('addStudent adds a student and assigns the next ID', () => {
  const existing = [{ id: 1, name: 'Aarav Shah', rollNo: '101', course: 'MCA' }];
  const updated = addStudent(existing, {
    name: 'Diya Patel',
    rollNo: '102',
    course: 'MCA'
  });

  assert.equal(updated.length, 2);
  assert.deepEqual(updated[1], {
    id: 2,
    name: 'Diya Patel',
    rollNo: '102',
    course: 'MCA'
  });
  assert.equal(existing.length, 1);
});

test('addStudent rejects missing details', () => {
  assert.throws(
    () => addStudent([], { name: 'Aarav', rollNo: '', course: 'MCA' }),
    /required/
  );
});

test('removeStudent removes the selected student', () => {
  const existing = [
    { id: 1, name: 'Aarav Shah', rollNo: '101', course: 'MCA' },
    { id: 2, name: 'Diya Patel', rollNo: '102', course: 'MCA' }
  ];

  const updated = removeStudent(existing, 1);
  assert.equal(updated.length, 1);
  assert.equal(updated[0].id, 2);
});
