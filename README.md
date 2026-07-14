# Arch-Patterns-NestJS

Код демонстрирует синергию следующих паттернов:

1. **Vertical Slice Architecture (VSA)**
   Группировка по бизнес-фичам (`modules/courses`), а не слоям. Высокая связность внутри среза, слабая — между ними.

2. **CQRS**
   Жесткое разделение. Команды (`assign-student.handler.ts`) мутируют стейт через Агрегаты. Запросы (Queries) идут в БД напрямую в обход домена (для скорости).

3. **Rich Domain Model (Aggregate Root)**
   Бизнес-логика заперта в `CourseEntity`. Стейт защищен (`structuredClone`). Правила декларативны (Specification). Хэндлер тупой — он только оркестрирует.

4. **Errors as Data (Result Pattern)**
   Без `throw new Exception` в домене. Типизированный возврат `Result<T, E>`. Перехват и HTTP-маппинг — задача барьерного `ResultInterceptor`.

5. **Event-Driven Architecture (EDA)**
   Агрегат накапливает доменные факты (`StudentAssignedEvent`) после мутации. Хэндлер извлекает их перед `save()` для публикации или Transactional Outbox.

6. **Dependency Inversion (DIP)**
   Домен и хэндлер не знают про базу. Зависимость идет только от контракта `ICourseRepository`.

 ### TODO
  добавить FSM и Outbox