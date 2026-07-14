export type CourseActorRole = 'ADMIN' | 'STUDENT';

/**
 * Паттерн Tolerant Reader (Local Contract).
 * Срез Courses ничего не знает о глобальном модуле Users или БД.
 * Он требует только наличие `id` и `role` у входящих объектов (утная типизация).
 */
export type CourseActor = {
  id: string;
  role: CourseActorRole;
};
