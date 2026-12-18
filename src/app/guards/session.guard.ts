import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { map } from 'rxjs';
import { LoginService } from '../services/login.services';

export const sessionGuard: CanActivateFn = (route) => {
  const login = inject(LoginService);
  const router = inject(Router);
  return login.ensureSessionValidated().pipe(map(valid => {
    if (!valid) {
      return router.createUrlTree(['/login']);
    }
    const changingPassword = route.routeConfig?.path === 'cambiarPass';
    if (login.requiresPasswordChange()) {
      return changingPassword || router.createUrlTree(['/cambiarPass']);
    }
    return changingPassword ? router.createUrlTree(['/home/inicio']) : true;
  }));
};
