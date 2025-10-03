type SuccessActionResult<T = any> = {
  success: true;
  data?: T;
  message?: string;
};

type ErrorActionResult = {
  success: false;
  message: string;
  detail?: any;
};

export type ActionResult<T = any> = SuccessActionResult<T> | ErrorActionResult;
