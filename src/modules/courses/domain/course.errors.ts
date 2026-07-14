import { TErrorsDictionary } from '@/core/types/common.types';

export const CourseErrors = {
  COURSE_NOT_FOUND: { status: 404, key: 'errors.course.not_found' },
  COURSE_ALREADY_ASSIGNED: { status: 422, key: 'errors.course.already_assigned' },
  COURSE_ACCESS_DENIED: { status: 403, key: 'errors.course.access_denied' },
  STUDENT_NOT_FOUND: { status: 404, key: 'errors.student.not_found' },
  COURSE_NOT_A_STUDENT: { status: 400, key: 'errors.course.not_a_student' },
} as const satisfies TErrorsDictionary;

export type CourseError = typeof CourseErrors[keyof typeof CourseErrors];
