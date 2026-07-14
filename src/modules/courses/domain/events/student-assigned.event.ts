import { IDomainEvent } from '@/core/domain/aggregate-root';

export class StudentAssignedEvent implements IDomainEvent {
  static readonly TOPIC = 'Course.StudentAssigned';
  public readonly topic = StudentAssignedEvent.TOPIC;

  constructor(
    public readonly courseId: string, 
    public readonly studentId: string
  ) {}
}
