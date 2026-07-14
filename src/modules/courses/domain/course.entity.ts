import { Result } from '@/core/result';
import { AggregateRoot } from '@/core/domain/aggregate-root';
import { CourseError, CourseErrors } from '@/modules/courses/domain/course.errors';
import { StudentAssignedEvent } from '@/modules/courses/domain/events/student-assigned.event';
import { CourseActor } from '@/modules/courses/types/course-actor';
import { CoursePolicies } from '@/modules/courses/domain/course.policies';

export type CourseState = { id: string; participants: string[] };

export class CourseEntity extends AggregateRoot {
  private readonly _state: CourseState;

  constructor(initialState: CourseState) {
    super();
    this._state = structuredClone(initialState);
  }

  get id() {
    return this._state.id;
  }

  get snapshot(): Readonly<CourseState> {
    return structuredClone(this._state);
  }

  assignStudent(student: CourseActor, actor: CourseActor): Result<void, CourseError> {
    const check = Result.check([
      { test: () => CoursePolicies.isAdmin(actor), error: CourseErrors.COURSE_ACCESS_DENIED },
      { test: () => CoursePolicies.isStudent(student), error: CourseErrors.COURSE_NOT_A_STUDENT },
      { test: () => !this._state.participants.includes(student.id), error: CourseErrors.COURSE_ALREADY_ASSIGNED }
    ]);
    if (!check.success) return check;
    
    this._state.participants.push(student.id);
    this.addDomainEvent(new StudentAssignedEvent(this.id, student.id));
    
    return Result.ok();
  }
}
