import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptorInterceptor: HttpInterceptorFn = (req, next) => {

  const Token = localStorage.getItem('auth_token');

    const authReq = Token ? req.clone({
      setHeaders: {
        Authorization: `Bearer ${Token}`
      }
    }):req;
    return next(authReq);

    //interceptor for the attaching the authorization header to the token
};
