import { CourseActor } from '@/modules/courses/types/course-actor';

export interface IStudentReader {
  find(id: string): Promise<CourseActor | null>;
}
