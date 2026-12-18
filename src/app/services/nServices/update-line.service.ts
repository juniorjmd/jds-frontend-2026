import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { actions } from 'src/app/models/app.db.actions';
import { httpOptions } from 'src/app/models/app.db.url';
import { TABLA } from 'src/app/models/app.db.tables';
import { CustomConsole } from 'src/app/models/CustomConsole';
import { ConfigService } from '../config.service';
@Injectable({
  providedIn: 'root'
})
export class UpdateLineService {
  configService =  inject(ConfigService)

  requestOptions:any;
  private readonly urlBase:string = this.configService.url.action;
  private readonly originTableMap: Record<string, string> = {
    bodegas: TABLA.inv_bodegas,
    descuentos: TABLA.inv_descuentos,
    existencias: TABLA.inv_mst_producto_existencias,
    grupos: TABLA.cnt_grupos,
    inventarios: TABLA.inventario,
    actividades: TABLA.actividad_descuento,
    marcas: TABLA.inv_marcas,
  };

  optHeader = httpOptions()

  constructor(private http: HttpClient) {
    CustomConsole.log('clientes actualizar linea tabla inicializado');

  }



editRegistro(id:number, modelo:any , origen:string): Observable<unknown> {
  const table = this.resolveTable(origen);
  if (!table) {
    return this.unsupportedOrigin(origen);
  }

  const payload = { ...modelo };
  delete payload.id;

  return this.http.post(this.urlBase, {
    action: actions.actionUpdate,
    _tabla: table,
    _where: [{ columna: 'id', tipocomp: '=', dato: id }],
    _arraydatos: payload,
  }, this.optHeader);
}


deleteRegistro(id:number, origen:string): Observable<unknown> {
  const table = this.resolveTable(origen);
  if (!table) {
    return this.unsupportedOrigin(origen);
  }

  return this.http.post(this.urlBase, {
    action: actions.actionDelete,
    _tabla: table,
    _where: [{ columna: 'id', tipocomp: '=', dato: id }],
  }, this.optHeader);
}

private resolveTable(origen: string): string | null {
  return this.originTableMap[origen] ?? null;
}

private unsupportedOrigin(origen: string): Observable<never> {
  return throwError(() => new Error(`El origen ${origen} aun no tiene contrato CRUD definido`));
}
}
