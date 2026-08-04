import { StudentService } from './services/student-service.js'
import { buildSummary } from './reporting/report-service.js'
import { loadStudents, saveStudents } from './persistence/json-store.js'

const dataPath = new URL('../data/students.json', import.meta.url)
const existing = await loadStudents(dataPath)
const service = new StudentService(existing)

if (service.list().length === 0) {
  const student = service.create({ name: 'Ada Lovelace', email: 'ada@example.com' })
  service.registerCourse(student.id, 'JS101', 'Programming Fundamentals')
  service.recordScore(student.id, 'JS101', 88)
}

await saveStudents(dataPath, service.list())

console.log('Students:', service.list())
console.log('Ranking:', service.sortedByAverage())
console.log('Summary:', buildSummary(service.list()))
