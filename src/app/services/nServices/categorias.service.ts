import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core'; 
import { Observable } from 'rxjs'; 
import { actions } from 'src/app/models/app.db.actions';
import { httpOptions } from 'src/app/models/app.db.url';
import { CustomConsole } from 'src/app/models/CustomConsole';
import { ConfigService } from '../config.service';

@Injectable({
  providedIn: 'root'
})
export class CategoriasService {

 
  constructor(private http: HttpClient, private configService: ConfigService) {
    CustomConsole.log('clientes service inicializado');
    
  }

  private get URL(): string {
    return this.configService.url.inventario;
  }

  getCategorias():Observable<any>{ 
      let datos = { 
              "action": actions.get_categorias  
            }
            CustomConsole.log('servicios de categorias - getCategorias', this.URL, datos, httpOptions());
   
        return this.http.post<any>(this.URL, datos, httpOptions());
    
 
  }

  editarElementoLinea( linea:any  , id:number){
   CustomConsole.log("lineaModificada" , linea , "idLineaCambiada" , id);
   
  }


}
