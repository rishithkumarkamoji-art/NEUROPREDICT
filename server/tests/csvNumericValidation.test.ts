import assert from 'node:assert/strict';
import test from 'node:test';
import { parseAndValidateStudentCsv, REQUIRED_CSV_COLUMNS } from '../../shared/academicRules.ts';

const validRow: Record<string, string> = {
  studentId: 'NP9001', fullName: 'New Student', email: 'student@example.org',
  department: 'Computer Science', semester: '5', section: 'A', enrollmentYear: '2024',
  attendance: '85', internalMarks: '80', previousGPA: '8.2', assignmentCompletion: '88',
  weeklyStudyHours: '18', previousPerformance: '81', subjectsNeedingImprovement: '0',
  participationScore: '82',
};

function parseRow(overrides: Record<string, string>) {
  const row = { ...validRow, ...overrides };
  const csv = [
    REQUIRED_CSV_COLUMNS.join(','),
    REQUIRED_CSV_COLUMNS.map((column) => row[column]).join(','),
  ].join('\n');
  return parseAndValidateStudentCsv(csv, new Set()).rows[0];
}

test('blank and whitespace numeric CSV cells are rejected', () => {
  const fields = [
    'semester', 'enrollmentYear', 'attendance', 'internalMarks', 'previousGPA',
    'assignmentCompletion', 'weeklyStudyHours', 'previousPerformance',
    'subjectsNeedingImprovement', 'participationScore',
  ];
  for (const field of fields) {
    for (const value of ['', '   ']) {
      const row = parseRow({ [field]: value });
      assert.equal(row.valid, false, `${field} should reject a blank cell`);
      assert.ok(row.errors.length > 0);
    }
  }
});

test('explicit zero remains valid for numeric fields that allow zero', () => {
  const row = parseRow({ attendance: '0', weeklyStudyHours: '0', subjectsNeedingImprovement: '0' });
  assert.equal(row.valid, true);
  assert.equal(row.data.attendance, 0);
  assert.equal(row.data.weeklyStudyHours, 0);
});
