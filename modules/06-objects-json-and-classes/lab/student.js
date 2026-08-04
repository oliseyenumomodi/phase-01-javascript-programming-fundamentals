export class Student {
  constructor({ id, name, email, courses = [] }) {
    if (!id || !name || !email) {
      throw new Error('Student requires id, name and email.')
    }
    this.id = id
    this.name = name.trim()
    this.email = email.trim().toLowerCase()
    this.courses = courses.map((course) => ({ ...course }))
  }

  registerCourse(code, title) {
    const normalisedCode = code.trim().toUpperCase()
    if (this.courses.some((course) => course.code === normalisedCode)) {
      throw new Error(`Course ${normalisedCode} is already registered.`)
    }
    this.courses.push({ code: normalisedCode, title: title.trim(), score: null })
  }

  recordScore(code, score) {
    if (!Number.isFinite(score) || score < 0 || score > 100) {
      throw new Error('Score must be between 0 and 100.')
    }
    const course = this.courses.find((item) => item.code === code.trim().toUpperCase())
    if (!course) throw new Error('Register the course before recording a score.')
    course.score = score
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
