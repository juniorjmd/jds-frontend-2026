import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { RecursoDetalle, Usuario } from '../interfaces/usuario.interface';
import { actions } from '../models/app.db.actions';
import { httpOptions } from '../models/app.db.url';
import { catchError, finalize, map, Observable, of } from 'rxjs';
import { CustomConsole } from '../models/CustomConsole';
import { ConfigService } from './config.service';
import { ApiResponse } from '../interfaces/api-response.interface';
import {
  AuthCurrentUserData,
  AuthLoginData,
  AuthPasswordResetData,
  AuthPasswordUpdateData,
  AuthSessionData,
} from '../interfaces/auth-response.interface';


@Injectable({
    providedIn: 'root'
})
export class LoginService {
 usuario!:Usuario;
    private permisosUsuario : RecursoDetalle[] = [];
    private passwordChangeRequired = false;

    ensureSessionValidated(): Observable<boolean> {
      const token = localStorage.getItem('sis41254#2@');
      this.passwordChangeRequired = false;
      if (!token) {
        return of(false);
      }

      return this.getUsuarioLogeado().pipe(
        map(({ usuario }) => {
          if (localStorage.getItem('sis41254#2@') !== token) {
            return false;
          }
          if (!usuario || Number(usuario.id) <= 0 || !Number.isFinite(Number(usuario.id)) ||
              usuario.change_pass == null || !Number.isFinite(Number(usuario.change_pass))) {
            this.clearSession();
            return false;
          }
          this.passwordChangeRequired = Number(usuario.change_pass) === 0;
          return true;
        }),
        catchError(error => {
          if ([401, 403].includes(error.status) && localStorage.getItem('sis41254#2@') === token) {
            this.clearSession();
          }
          return of(false);
        })
      );
    }

    requiresPasswordChange(): boolean {
      return this.passwordChangeRequired;
    }

    logout(): Observable<void> {
      const token = localStorage.getItem('sis41254#2@');
      if (!token) {
        this.clearSession();
        return of(undefined);
      }

      return this.http.post(this.configService.url.login, {
        action: 'c332258e69e38f18450f9a48c65c89d9e436c561',
        _llaveSession: token
      }, httpOptions()).pipe(
        map(() => undefined),
        finalize(() => {
          if (localStorage.getItem('sis41254#2@') === token) {
            this.clearSession();
          }
        })
      );
    }

    private clearSession(): void {
      localStorage.removeItem('sis41254#2@');
      localStorage.removeItem('#2@56YH7H82BF');
      this.passwordChangeRequired = false;
    }

    // private _configService = inject(configService); 
constructor(private http: HttpClient ,  private configService:ConfigService){ 
        CustomConsole.log('servicios loguin inicializado');        
    }

    /*
    
    */  
    getLogin( L_usuario: string , L_contraseña: string): Observable<AuthLoginData> {
        const datos = {"action": actions.actionlogin ,
                    "_password" : L_contraseña,
                    "_usuario" : L_usuario
                };
        return this.http
          .post<ApiResponse<AuthLoginData>>(this.configService.url.login , datos, this.configService.url.httpOptionsSinAutorizacion as any)
          .pipe(map((response: any) => response.data as AuthLoginData));
    } 


    private getPermisos(idPerfil:number):RecursoDetalle[]{
        return this.permisosUsuario;
    }
    private getLlaveRegistro(){
        return this.usuario.key_registro;
    }
    getUsuarioLogeado(): Observable<AuthSessionData> {
        const datos = {"action": actions.actionValidarKeylogin ,
                    "_llaveSession" : localStorage.getItem('sis41254#2@')
                };
        return this.http
          .post<ApiResponse<AuthSessionData>>(this.configService.url.login , datos, httpOptions())
          .pipe(map((response) => response.data));
    }
    

    setRenovacionContrasena(_usuario:string):Observable<AuthPasswordResetData>{
      const datos = {"action": actions.actionResetearPass ,
                  _usuario
              };
      return this.http
        .post<ApiResponse<AuthPasswordResetData>>(this.configService.url.login , datos, httpOptions())
        .pipe(map((response) => response.data));
  }


    getUsuarioLogeadoObs(invoker: string = ''): Observable<AuthSessionData> {
        const datos = {
          "action": actions.actionValidarKeylogin,
          "_llaveSession": localStorage.getItem('sis41254#2@'),
          "_invoker": invoker
        };
        return this.http
          .post<ApiResponse<AuthSessionData>>(this.configService.url.login, datos, httpOptions())
          .pipe(map((response) => response.data));
      }

    // async  getUsuarioLogeadoAsync(invoker :string = '')
    // {       
    //     let datos = {"action": actions.actionValidarKeylogin ,
    //     "_llaveSession" : localStorage.getItem('sis41254#2@')  ,"_invoker": invoker };
    //     return await   this.http.post(this.configService.url.login , datos, httpOptions()).toPromise() ; 
    // }
     getUsuarioLogeadoAsync(invoker: string = ''): Observable<AuthSessionData> {
        const datos = {
          action: actions.actionValidarKeylogin,
          _llaveSession: localStorage.getItem('sis41254#2@'),
          _invoker: invoker
        };
        return this.http
          .post<ApiResponse<AuthSessionData>>(this.configService.url.login, datos, httpOptions())
          .pipe(map((response) => response.data));
      } 
      
  SET_PASS_USUARIO( _id_usuario:number, _pass:string): Observable<AuthPasswordUpdateData> {
        const datos = {
          action: actions.actionSetPass, _id_usuario, _pass
        };
        return this.http
          .post<ApiResponse<AuthPasswordUpdateData>>(this.configService.url.login, datos, httpOptions())
          .pipe(map((response) => response.data));
      }
  getDatosUsuarioLogeado(invoker: string = ''): Observable<AuthCurrentUserData> {
        const datos = {
          action: actions.actionGetUsuarioActual,
          _llaveSession: localStorage.getItem('sis41254#2@'),
          _invoker: invoker
        };
        return this.http
          .post<ApiResponse<AuthCurrentUserData>>(this.configService.url.login, datos, httpOptions())
          .pipe(map((response) => response.data));
      }

  getErrorMessage(error: any): string {
      const rawApiError = error?.error?.error;
      const apiMessage = typeof rawApiError === 'string'
        ? rawApiError
        : rawApiError?.message;
      const fallbackMessage = error?.error?.message;
      const textMessage = error?.message;

      return apiMessage || fallbackMessage || textMessage || 'Error inesperado';
  }
    }
 
