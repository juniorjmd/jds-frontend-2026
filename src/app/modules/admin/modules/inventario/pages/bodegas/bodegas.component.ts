import { Component, OnInit } from '@angular/core';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal'; 
import { ModalCrearBodegaComponent } from '../../component/modal-crear-bodega/modal-crear-bodega.component';
import { ColumnasTabla } from 'src/app/interfaces/nInterfaces/columnas-tabla';
import { ProductoService } from 'src/app/services/producto.service';
import { BodegasModule } from 'src/app/models/bodegas/bodegas.module';
import { loading } from 'src/app/models/app.loading';
import { InventarioWarehousesResponse } from 'src/app/interfaces/inventario-response.interface';
import Swal from 'sweetalert2';

@Component({
  templateUrl: './bodegas.component.html',
  styleUrls: ['./bodegas.component.css']
})
export class BodegasComponent implements OnInit {
  origen = 'bodegas';
  datos:BodegasModule[] = [];
  ColumnasTabla:ColumnasTabla[] = [
  { name : 'nombre' , columna : 'nombre', editabe: true },
  { name : 'descripcion' , columna : 'descripcion', editabe: true },
  { name : 'tipo_descripcion' , columna : 'tipo' },
  { name : 'nombre_estado' , columna : 'estado' }
  ];
 
bsModalRef!: BsModalRef;
constructor(
  private modalService: BsModalService,
  private productoService: ProductoService,
  private loading: loading
){

}

ngOnInit(): void {
  this.cargarBodegas();
}

private cargarBodegas(): void {
  this.loading.show();
  this.productoService.getbodegas().subscribe({
    next: (response: InventarioWarehousesResponse) => {
      this.datos = response.ok ? (response.data.warehouses ?? []) : [];
    },
    error: (error) => {
      this.datos = [];
      Swal.fire(this.productoService.getErrorMessage(error), '', 'error');
    },
    complete: () => this.loading.hide()
  });
}
  
openModal() {
  this.bsModalRef = this.modalService.show(ModalCrearBodegaComponent);
  this.bsModalRef.onHidden?.subscribe(() => {
    this.cargarBodegas();
  });
}
  
  
}
