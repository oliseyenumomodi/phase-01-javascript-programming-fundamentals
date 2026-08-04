export function addStudent(students, student) {
  return [...students, { ...student }]
}

export function removeStudent(students, id) {
  return students.filter((student) => student.id !== id)
}

export function findStudent(students, id) {
  return students.find((student) => student.id === id) ?? null
}

export function searchStudents(students, query) {
  const normalised = query.trim().toLowerCase()
  return students.filter((student) =>
    student.name.toLowerCase().includes(normalised) ||
    student.email.toLowerCase().includes(normalised)
  )
}

export function sortStudentsByName(students) {
  return [...students].sort((a, b) => a.name.localeCompare(b.name))
}
