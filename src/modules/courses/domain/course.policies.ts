import { CourseActor } from '@/modules/courses/types/course-actor';
import { TPolicyDictionary } from '@/core/types/common.types';

export const CoursePolicies = {
  isAdmin: (actor: CourseActor) => actor.role === 'ADMIN',
  isStudent: (user: CourseActor) => user.role === 'STUDENT',
  canViewCourse: (actor: CourseActor, isPublished: boolean) => 
    actor.role === 'ADMIN' || isPublished,
} as const satisfies TPolicyDictionary<CourseActor>;
