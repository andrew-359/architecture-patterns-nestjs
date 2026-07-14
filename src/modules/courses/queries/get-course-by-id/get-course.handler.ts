import { Result } from '@/core/result';
import { CourseError, CourseErrors } from '@/modules/courses/domain/course.errors';
import { CourseActor } from '@/modules/courses/types/course-actor';
import { CoursePolicies } from '@/modules/courses/domain/course.policies';

// Мок Prisma для примера. В реальности инжектится PrismaService
export class PrismaServiceMock {
  course = {
    findUnique: async (args: any) => ({
      id: args.where.id,
      title: 'Advanced NestJS Architecture',
      isPublished: true,
      _count: { participants: 10 }
    })
  };
}

type CourseReadDto = { id: string; title: string; participantsCount: number };

export class GetCourseHandler {
  constructor(private db: PrismaServiceMock) {}

  async execute(courseId: string, actor: CourseActor): Promise<Result<CourseReadDto, CourseError>> {
    // CQRS: Читаем напрямую из БД, игнорируя Domain Model и AggregateRoot
    const data = await this.db.course.findUnique({
      where: { id: courseId },
      select: { 
        id: true, 
        title: true, 
        isPublished: true,
        _count: { select: { participants: true } }
      },
    });

    // Lookup table валидаций через ядро (в том числе AuthZ)
    const check = Result.check([
      { test: () => !!data, error: CourseErrors.COURSE_NOT_FOUND },
      { test: () => CoursePolicies.canViewCourse(actor, data!.isPublished), error: CourseErrors.COURSE_ACCESS_DENIED }
    ]);
    if (!check.success) return check;

    return Result.ok({ 
      id: data!.id, 
      title: data!.title, 
      participantsCount: data!._count.participants 
    });
  }
}
