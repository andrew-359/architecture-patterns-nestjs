import { ICourseRepository } from '@/modules/courses/domain/course.repository.interface';
import { CourseEntity } from '@/modules/courses/domain/course.entity';

export class CourseRepository implements ICourseRepository {
  async findById(id: string): Promise<CourseEntity | null> {
    return null; // Mock
  }

  async save(course: CourseEntity): Promise<void> {
    // 1. Извлекаем доменные события, накопившиеся в Агрегате
    const events = course.clearDomainEvents();
    
    // 2. Сохраняем агрегат и события в одной транзакции (Паттерн Transactional Outbox)
    // await prisma.$transaction([ ... ])
    
    console.log(`[Infrastructure] Saved course ${course.id}`);
    console.log(`[Infrastructure] Dispatched events:`, events);
  }
}
