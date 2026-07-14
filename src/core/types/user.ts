export type UserRole = 'ADMIN' | 'STUDENT';

/**
 * Глобальный системный тип (Shared Kernel).
 * Представляет, например, общий Payload из JWT-токена, который AuthGuard кладет в req.user.
 * Локальные модули (как courses) могут либо использовать его напрямую, либо мапить в свои локальные контракты (Tolerant Reader).
 */
export type User = {
  id: string;
  role: UserRole;
};
