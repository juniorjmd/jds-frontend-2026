import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgForm } from '@angular/forms';
import { timeout } from 'rxjs';
import Swal from 'sweetalert2';

import { LoginService } from 'src/app/services/login.services';
import { DatosInicialesService } from 'src/app/services/DatosIniciales.services';
import { vwsucursal } from 'src/app/models/app.db.interfaces';
import { Modal1Component } from 'src/app/modules/shared/components/modal1/modal1.component';
import { UsuarioModel } from 'src/app/models/usuario.model';
import { CustomConsole } from 'src/app/models/CustomConsole';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  providers: [Modal1Component]
})
export class LoginComponent implements OnInit {
  usuario!: UsuarioModel;
  sucursal: vwsucursal[] = [];

  initialState: 'loading' | 'ready' | 'error' = 'loading';
  private initialRequestPending = false;
  isLoading = false;
  showPassword = false;
  anioActual = new Date().getFullYear();

  constructor(
    private _datosInicialesService: DatosInicialesService,
    private _loginService: LoginService,
    private _Router: Router
  ) {}

  get sucursalActual(): vwsucursal | undefined {
    return this.sucursal?.[0];
  }

  ngOnInit(): void {
    this.usuario = new UsuarioModel(undefined);
    this.getDatosInciales();
  }

  getDatosInciales(): void {
    if (this.initialRequestPending) {
      return;
    }
    this.initialRequestPending = true;
    this.initialState = 'loading';
    this._datosInicialesService.getDatosIniSucursal().pipe(timeout(15000)).subscribe({
      next: (data: any) => {
        this.initialRequestPending = false;
        this.sucursal = Array.isArray(data) ? data : [];
        const marca = this.sucursal[0];
        if (marca && ((typeof marca.nombre_suc === 'string' && marca.nombre_suc.trim()) || (typeof marca.logo === 'string' && marca.logo.trim()))) {
          this._datosInicialesService.chageSucursal(marca);
          this.initialState = 'ready';
        } else {
          this.initialState = 'error';
        }
      },
      error: () => {
        this.initialRequestPending = false;
        this.initialState = 'error';
      },
      complete: () => {
        this.initialRequestPending = false;
        if (this.initialState === 'loading') {
          this.initialState = 'error';
        }
      }
    });
  }

  login(form: NgForm): void {
    if (form.invalid || this.isLoading) {
      return;
    }

    this.isLoading = true;

    this._loginService.getLogin(this.usuario.Login, this.usuario.pass).subscribe({
      next: (datos) => {
        try {
          const user = datos?.usuario;
          if (datos?._result !== '100' || !user || typeof user.key_registro !== 'string' ||
              !user.key_registro.trim() || !Number.isFinite(Number(user.id)) || Number(user.id) <= 0 ||
              user.change_pass === undefined || user.change_pass === null ||
              !Number.isFinite(Number(user.change_pass))) {
            Swal.fire('No se pudo iniciar sesión', 'El servidor no devolvió una sesión válida. Vuelve a intentarlo.', 'error');
            this.isLoading = false;
            return;
          }

          localStorage.setItem('sis41254#2@', user.key_registro);
          localStorage.setItem('#2@56YH7H82BF', `${user.id}`);

          this.isLoading = false;

          if (Number(user.change_pass) === 0) {
            this._Router.navigate(['/cambiarPass']);
          } else {
            this._Router.navigate(['/home/inicio']);
          }
        } catch (error) {
          this.isLoading = false;
          CustomConsole.log('error procesando login', error);
          Swal.fire('Error', 'No fue posible completar el inicio de sesión.', 'error');
        }
      },
      error: (error) => {
        this.isLoading = false;
        CustomConsole.log(error);
        Swal.fire('Error', this._loginService.getErrorMessage(error), 'error');
      }
    });
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }
}
