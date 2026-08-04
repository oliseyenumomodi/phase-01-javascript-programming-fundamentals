export class StudentService {
  constructor(students = []) {
    this.students = students.map((student) => ({ ...student }))
  }

  add(student) {
    if (this.students.some((item) => item.id === student.id)) {
      throw new Error('Student ID already exists.')
    }
    this.students.push({ ...student })
    return { ...student }
  }

  find(id) {
    const student = this.students.find((item) => item.id === id)
    if (!student) throw new Error('Student not found.')
    return { ...student }
  }
}
