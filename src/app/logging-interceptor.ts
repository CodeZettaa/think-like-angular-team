import { HttpInterceptorFn } from '@angular/common/http';

export const loggingInterceptor: HttpInterceptorFn = (req, next) => {
  console.log(
    `[HTTP Interceptor]`,
    req.method,
    req.urlWithParams
  );

  return next(req);
};
