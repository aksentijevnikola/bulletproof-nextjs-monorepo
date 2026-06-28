export type ApiResult<T> =
  | {
      success: true;
      data: T;
    }
  | {
      success: false;
      error: {
        status: number;
        message: string;
        code?: string;
        details?: unknown;
      };
    };
