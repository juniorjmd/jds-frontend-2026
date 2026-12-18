import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { syncAppDbRuntime, url } from '../models/app.db.url';

@Injectable({
  providedIn: 'root'
})
export class ConfigService {
  private configUrl = 'assets/config.json';
  public config: any;
  public url: any;
  public enviroment!: string;
  public printer: any;

  constructor(private http: HttpClient) {}

  loadConfig(): Promise<any> {
    return firstValueFrom(this.http.get<any>(this.configUrl))
      .then(config => {
        this.config = config;
        if (typeof config.baseURL !== 'string' || !config.baseURL.trim() || !config.endpoints || ['action', 'actionDocumentos', 'admin', 'actionVentas', 'brand', 'datosIniciales', 'login', 'inventario', 'csv_manager'].some(key => typeof config.endpoints[key] !== 'string' || /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(config.endpoints[key]))) {
          throw new Error('Configuración API inválida');
        }
        syncAppDbRuntime(config);
        this.url = url;
        this.printer = config.printer;
        this.enviroment = config.enviroment;

        console.log('Configuración cargada:', this.url, this.enviroment);
      })
      .catch((error: any) => {
        console.error('Error al cargar la configuración', error);
        throw error;
      });
  }
}
