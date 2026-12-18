import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import Swal from 'sweetalert2';

import { AuthLoginData } from 'src/app/interfaces/auth-response.interface';
import { UsuarioModel } from 'src/app/models/usuario.model';
import { DatosInicialesService } from 'src/app/services/DatosIniciales.services';
import { LoginService } from 'src/app/services/login.services';
import { LoginComponent } from './login.component';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let loginService: jasmine.SpyObj<LoginService>;
  let router: jasmine.SpyObj<Router>;
  const form = { invalid: false } as NgForm;
  const response: AuthLoginData = {
    _result: '100',
    usuario: {
      id: 1,
      nombre: 'Prueba',
      descripcion: '',
      img: '',
      id_perfil: 1,
      nombre_perfil: '',
      key_registro: 'test-session',
      change_pass: 1,
      permisos: [{ nombre_recurso: 'Admin', display_nombre: 'Admin', idtipo: 1, tipo: 'menu' }]
    }
  };

  beforeEach(() => {
    loginService = jasmine.createSpyObj<LoginService>('LoginService', ['getLogin', 'getErrorMessage']);
    router = jasmine.createSpyObj<Router>('Router', ['navigate']);
    component = new LoginComponent(
      jasmine.createSpyObj<DatosInicialesService>('DatosInicialesService', ['getDatosIniSucursal']),
      loginService,
      router
    );
    component.usuario = new UsuarioModel(undefined);
    component.usuario.Login = 'test-user';
    component.usuario.pass = 'test-password';
    spyOn(Swal, 'fire');
  });

  afterEach(() => {
    localStorage.removeItem('sis41254#2@');
    localStorage.removeItem('#2@56YH7H82BF');
  });

  it('stores the session and navigates to the home page after a successful login', () => {
    loginService.getLogin.and.returnValue(of(response));

    component.login(form);

    expect(localStorage.getItem('sis41254#2@')).toBe('test-session');
    expect(localStorage.getItem('#2@56YH7H82BF')).toBe('1');
    expect(router.navigate).toHaveBeenCalledOnceWith(['/home/inicio']);
    expect(component.isLoading).toBeFalse();
  });

  it('routes a user with a pending password change to the password screen', () => {
    loginService.getLogin.and.returnValue(of({
      ...response,
      usuario: { ...response.usuario, change_pass: 0 }
    }));

    component.login(form);

    expect(router.navigate).toHaveBeenCalledOnceWith(['/cambiarPass']);
  });

  it('rejects an incomplete session without storing or navigating', () => {
    loginService.getLogin.and.returnValue(of({
      ...response,
      usuario: { ...response.usuario, key_registro: '' }
    }));

    component.login(form);

    expect(localStorage.getItem('sis41254#2@')).toBeNull();
    expect(router.navigate).not.toHaveBeenCalled();
    expect(Swal.fire).toHaveBeenCalled();
    expect(component.isLoading).toBeFalse();
  });

  it('surfaces a login error without navigating', () => {
    loginService.getLogin.and.returnValue(throwError(() => new Error('test failure')));
    loginService.getErrorMessage.and.returnValue('No se pudo iniciar sesión');

    component.login(form);

    expect(router.navigate).not.toHaveBeenCalled();
    expect(Swal.fire).toHaveBeenCalled();
    expect(component.isLoading).toBeFalse();
  });
});
