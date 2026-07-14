export const RESULT_BRAND = Symbol('Result');

export type Result<T, E = Error> = 
  | { [RESULT_BRAND]: true; success: true; data: T }
  | { [RESULT_BRAND]: true; success: false; error: E };

export const Result = {
  ok: <T = void>(data?: T): Result<T, never> => 
    ({ [RESULT_BRAND]: true, success: true, data: data as T }),
  
  fail: <E>(error: E): Result<never, E> => 
    ({ [RESULT_BRAND]: true, success: false, error }),
  
  // Паттерн Specification (вынесли из домена и хэндлеров в ядро)
  check: <E>(rules: { test: () => boolean; error: E }[]): Result<void, E> => {
    const failed = rules.find(r => !r.test());
    return failed ? Result.fail(failed.error) : Result.ok();
  }
};
