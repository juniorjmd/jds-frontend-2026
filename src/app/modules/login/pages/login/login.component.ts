import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgForm } from '@angular/forms';
import Swal from 'sweetalert2';

import { LoginService } from 'src/app/services/login.services';
import { DatosInicialesService } from 'src/app/services/DatosIniciales.services';
import { Modal1Component } from 'src/app/modules/shared/components/modal1/modal1.component';
import { UsuarioModel } from 'src/app/models/usuario.model';
import { CustomConsole } from 'src/app/models/CustomConsole';
import { PublicBranchBranding } from 'src/app/interfaces/datos-iniciales-response.interface';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  providers: [Modal1Component]
})
export class LoginComponent implements OnInit {
  usuario!: UsuarioModel;
  sucursal: PublicBranchBranding[] = [];

  isLoading = false;
  showPassword = false;
  anioActual = new Date().getFullYear();

  constructor(
    private _datosInicialesService: DatosInicialesService,
    private _loginService: LoginService,
    private _Router: Router
  ) {}

  get sucursalActual(): PublicBranchBranding | undefined {
    return this.sucursal?.[0];
  }

  ngOnInit(): void {
    this.usuario = new UsuarioModel(undefined);
    this.getDatosInciales();
  }

  getDatosInciales(): void {
    this._datosInicialesService.getPrincipalBranchBranding().subscribe({
      next: (data: any) => {
        this.sucursal = Array.isArray(data) ? data : [];
      },
      error: (error) => {
        CustomConsole.log('error retornado', error);
        Swal.fire(
          '_datosInicialesService - error',
          this._datosInicialesService.getErrorMessage(error),
          'error'
        );
      }
    });
  }

  async login(form: NgForm): Promise<void> {
    if (form.invalid || this.isLoading) {
      return;
    }

    this.isLoading = true;

    this._loginService.getLogin(this.usuario.Login, this.usuario.pass).subscribe({
      next: async (datos) => {
        try {
          if (!datos?.usuario) {
            Swal.fire('Error', 'Usuario o contraseña inválidos.', 'error');
            this.isLoading = false;
            return;
          }

          CustomConsole.log('respuesta getLogin', datos.usuario);

          localStorage.setItem('sis41254#2@', datos.usuario.key_registro);

          const branches = await firstValueFrom(this._datosInicialesService.getDatosIniSucursal());
          if (branches.length === 0) {
            throw new Error('No fue posible cargar el contexto de la empresa.');
          }
          this._datosInicialesService.chageSucursal(branches[0]);
          localStorage.setItem('#2@56YH7H82BF', `${datos.usuario.id}`);

          const digestBuffer = await this._loginService.digestMessage(new Date().toDateString());
          localStorage.setItem('#2@JIEQPJKASFÑLKJ', digestBuffer);
          localStorage.setItem(digestBuffer, datos.usuario.permisos.join());

          this.isLoading = false;

          if (datos.usuario.change_pass === 0) {
            this._Router.navigate(['cambiarPass']);
          } else {
            this._Router.navigate(['home']);
          }
        } catch (error) {
          localStorage.removeItem('sis41254#2@');
          localStorage.removeItem('#2@56YH7H82BF');
          this.isLoading = false;
          CustomConsole.log('error procesando login', error);
          Swal.fire('Error', this._datosInicialesService.getErrorMessage(error), 'error');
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
