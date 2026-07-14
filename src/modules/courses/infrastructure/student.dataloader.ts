import { CourseActor } from '@/modules/courses/types/course-actor';
import { DataLoaderMock } from '@/core/infrastructure/dataloader.mock';
import { IStudentReader } from '@/modules/courses/domain/student.reader.interface';

/**
 * Локальный адаптер для батчинга. 
 * Возвращает данные строго в формате локального контракта CourseActor.
 */
export class StudentDataLoader implements IStudentReader {
  private loader: DataLoaderMock<string, CourseActor | null>;

  constructor() {
    this.loader = new DataLoaderMock<string, CourseActor | null>(async (ids: readonly string[]) => {
      // Имитация батч-запроса: SELECT id, role FROM users WHERE id IN (...)
      const students: CourseActor[] = []; 
      
      const map = new Map(students.map(s => [s.id, s]));
      return ids.map(id => map.get(id) ?? null);
    });
  }

  async find(id: string): Promise<CourseActor | null> {
    return this.loader.load(id);
  }
}
