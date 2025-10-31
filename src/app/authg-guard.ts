import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { Router } from '@angular/router'
import { Authservice } from './authservice';
export const authgGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const authser=inject(Authservice);
  const token=authser.isloggedin();
 // const token = localStorage.getItem('auth_token');
  if(token){   
    return true;
  }
  else{
    router.navigate(['/login']);
    return false;
  }
  
};
