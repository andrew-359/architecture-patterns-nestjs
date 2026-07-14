import { CourseEntity } from "@/modules/courses/domain/course.entity";

export interface ICourseRepository {
  findById(id: string): Promise<CourseEntity | null>;
  /** Persists state + extracts domain events into Outbox (single tx) */
  save(course: CourseEntity): Promise<void>;
}
