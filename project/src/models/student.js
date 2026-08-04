import { normaliseEmail, validateName, validateScore } from '../utils/validation.js'

export class Student {
  constructor({ id, name, email, courses = [] }) {
    if (!id) throw new Error('Student ID is required.')
    this.id = id
    this.name = validateName(name)
    this.email = normaliseEmail(email)
    this.courses = courses.map((course) => ({ ...course }))
  }

  registerCourse(code, title) {
    const normalisedCode = code.trim().toUpperCase()
    if (!normalisedCode || !title?.trim()) {
      throw new Error('Course code and title are required.')
    }
    if (this.courses.some((course) => course.code === normalisedCode)) {
      throw new Error(`Course ${normalisedCode} is already registered.`)
    }
    this.courses.push({ code: normalisedCode, title: title.trim(), score: null })
  }

  recordScore(code, score) {
    const course = this.courses.find((item) => item.code === code.trim().toUpperCase())
    if (!course) throw new Error('Register the course before recording a score.')
    course.score = validateScore(score)
  }

  average() {
    const scored = this.courses.filter((course) => Number.isFinite(course.score))
    if (scored.length === 0) return 0
    return scored.reduce((total, course) => total + course.score, 0) / scored.length
  }

  toJSON() {
    return {
      id: this.id,
      name: this.name,
      email: this.email,
      courses: this.courses.map((course) => ({ ...course })),
    }
  }
}
