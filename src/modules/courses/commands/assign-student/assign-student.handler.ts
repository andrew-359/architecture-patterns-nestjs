import { Result } from '@/core/result';
import { CourseError, CourseErrors } from '@/modules/courses/domain/course.errors';
import { ICourseRepository } from '@/modules/courses/domain/course.repository.interface';
import { CourseActor } from '@/modules/courses/types/course-actor';
import { IStudentReader } from '@/modules/courses/domain/student.reader.interface';

export class AssignStudentHandler {
  constructor(
    private readonly repo: ICourseRepository,
    private readonly studentReader: IStudentReader
  ) {}

  async execute(courseId: string, studentId: string, actor: CourseActor): Promise<Result<void, CourseError>> {
    const [course, student] = await Promise.all([
      this.repo.findById(courseId),
      this.studentReader.find(studentId)
    ]);
    
    // Паттерн Specification через ядро
    const check = Result.check([
      { test: () => !!course, error: CourseErrors.COURSE_NOT_FOUND },
      { test: () => !!student, error: CourseErrors.STUDENT_NOT_FOUND }
    ]);
    if (!check.success) return check;

    // Теперь передаем в домен проверенную сущность
    const result = course!.assignStudent(student!, actor);
    if (!result.success) return result; 

    await this.repo.save(course!);
    return Result.ok();
  }
}

