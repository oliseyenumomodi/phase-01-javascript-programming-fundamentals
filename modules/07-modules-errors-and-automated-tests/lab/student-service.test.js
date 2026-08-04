import test from 'node:test'
import assert from 'node:assert/strict'
import { StudentService } from './student-service.js'

test('adds and finds a student', () => {
  const service = new StudentService()
  service.add({ id: 'STU-0001', name: 'Ada' })
  assert.deepEqual(service.find('STU-0001'), { id: 'STU-0001', name: 'Ada' })
})

test('rejects a duplicate id', () => {
  const service = new StudentService([{ id: 'STU-0001', name: 'Ada' }])
  assert.throws(
    () => service.add({ id: 'STU-0001', name: 'Grace' }),
    /already exists/
  )
})
