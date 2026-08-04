import { Student } from '../models/student.js'
import { normaliseEmail, validateName } from '../utils/validation.js'

export class StudentService {
  constructor(students = []) {
    this.students = students.map((student) => new Student(student))
    this.nextNumber = this.students.length + 1
  }

  create({ name, email }) {
    const normalisedEmail = normaliseEmail(email)
    if (this.students.some((student) => student.email === normalisedEmail)) {
      throw new Error('A student with this email already exists.')
    }

    const student = new Student({
      id: `STU-${String(this.nextNumber++).padStart(4, '0')}`,
      name,
      email: normalisedEmail,
    })
    this.students.push(student)
    return student
  }

  list() {
    return this.students.map((student) => student.toJSON())
  }

  findById(id) {
    const student = this.students.find((item) => item.id === id)
    if (!student) throw new Error('Student not found.')
    return student
  }

  search(query) {
    const normalised = query.trim().toLowerCase()
    return this.students
      .filter((student) =>
        student.name.toLowerCase().includes(normalised) ||
        student.email.includes(normalised)
      )
      .map((student) => student.toJSON())
  }

  update(id, changes) {
    const student = this.findById(id)

    if (changes.name !== undefined) {
      student.name = validateName(changes.name)
    }

    if (changes.email !== undefined) {
      const email = normaliseEmail(changes.email)
      if (this.students.some((item) => item.id !== id && item.email === email)) {
        throw new Error('A student with this email already exists.')
      }
      student.email = email
    }

    return student
  }

  delete(id) {
    const index = this.students.findIndex((item) => item.id === id)
    if (index === -1) throw new Error('Student not found.')
    const [deleted] = this.students.splice(index, 1)
    return deleted.toJSON()
  }

  registerCourse(id, code, title) {
    const student = this.findById(id)
    student.registerCourse(code, title)
    return student
  }

  recordScore(id, code, score) {
    const student = this.findById(id)
    student.recordScore(code, score)
    return student
  }

  sortedByAverage() {
    return [...this.students]
      .sort((a, b) => b.average() - a.average())
      .map((student) => ({ ...student.toJSON(), average: student.average() }))
  }
}
