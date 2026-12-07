import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';  
import { Inventario } from 'src/app/interfaces/nInterfaces/inventario';
import { httpOptions } from 'src/app/models/app.db.url';
import { CustomConsole } from 'src/app/models/CustomConsole';
import { ConfigService } from '../config.service';

@Injectable({
  providedIn: 'root'
})
export class InventarioService {

  constructor(private http: HttpClient, private configService: ConfigService) {
    CustomConsole.log('inventario service inicializado');
    
  }

  private get URL(): string {
    return this.configService.url.inventario;
  }
  
  getInventarios(){
      
    return this.http.get<Inventario[]>( `${this.URL}` , httpOptions());
 
  }

  setInventarios( data:Inventario){
      CustomConsole.log( `${this.URL}`,data , httpOptions());
      
    return this.http.post<Inventario[]>( `${this.URL}`,data , httpOptions());
 
  }

  editarElementoLinea( linea:any  , id:number){
   CustomConsole.log("lineaModificada" , linea , "idLineaCambiada" , id);
   
  }

}
