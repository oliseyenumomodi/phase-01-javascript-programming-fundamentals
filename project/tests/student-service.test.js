import test from 'node:test'
import assert from 'node:assert/strict'
import { StudentService } from '../src/services/student-service.js'

test('creates a student with a generated id', () => {
  const service = new StudentService()
  const student = service.create({ name: 'Ada Lovelace', email: 'ADA@example.com' })
  assert.equal(student.id, 'STU-0001')
  assert.equal(student.email, 'ada@example.com')
})

test('prevents duplicate email addresses', () => {
  const service = new StudentService()
  service.create({ name: 'Ada', email: 'ada@example.com' })
  assert.throws(
    () => service.create({ name: 'Grace', email: 'ADA@example.com' }),
    /already exists/
  )
})

test('supports update and delete', () => {
  const service = new StudentService()
  const student = service.create({ name: 'Ada', email: 'ada@example.com' })
  service.update(student.id, { name: 'Ada Lovelace' })
  assert.equal(service.findById(student.id).name, 'Ada Lovelace')
  assert.equal(service.delete(student.id).id, student.id)
  assert.equal(service.list().length, 0)
})

test('registers a course and prevents duplicates', () => {
  const service = new StudentService()
  const student = service.create({ name: 'Ada', email: 'ada@example.com' })
  service.registerCourse(student.id, 'js101', 'JavaScript')
  assert.throws(
    () => service.registerCourse(student.id, 'JS101', 'JavaScript'),
    /already registered/
  )
})

test('records valid scores and calculates averages', () => {
  const service = new StudentService()
  const student = service.create({ name: 'Ada', email: 'ada@example.com' })
  service.registerCourse(student.id, 'JS101', 'JavaScript')
  service.recordScore(student.id, 'JS101', 88)
  assert.equal(service.findById(student.id).average(), 88)
})

test('rejects an invalid score', () => {
  const service = new StudentService()
  const student = service.create({ name: 'Ada', email: 'ada@example.com' })
  service.registerCourse(student.id, 'JS101', 'JavaScript')
  assert.throws(
    () => service.recordScore(student.id, 'JS101', 120),
    /between 0 and 100/
  )
})
