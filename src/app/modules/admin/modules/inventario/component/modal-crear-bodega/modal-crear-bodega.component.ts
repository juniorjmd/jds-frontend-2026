import { Component } from '@angular/core';
import { BsModalRef } from 'ngx-bootstrap/modal';
import Swal from 'sweetalert2';
import { ApiResponse } from 'src/app/interfaces/api-response.interface';
import { GenericMutationPayload } from 'src/app/interfaces/generic-response.interface';
import { BodegasModule } from 'src/app/models/bodegas/bodegas.module';
import { loading } from 'src/app/models/app.loading';
import { ProductoService } from 'src/app/services/producto.service';

@Component({
  templateUrl: './modal-crear-bodega.component.html',
  styleUrls: ['./modal-crear-bodega.component.css']
})
export class ModalCrearBodegaComponent {
  bodega = new BodegasModule('', '', 1, '');

  readonly tipos = [
    { value: 1, label: 'Bodega' },
    { value: 2, label: 'Bodega punto de venta' }
  ];

  readonly estados = [
    { value: 1, label: 'Activo' },
    { value: 0, label: 'Inactivo' }
  ];

  constructor(
    public bsModalRef: BsModalRef,
    private productoService: ProductoService,
    private loading: loading
  ) {}

  close(): void {
    this.bsModalRef.hide();
  }

  save(): void {
    this.bodega.nombre = (this.bodega.nombre || '').trim();
    this.bodega.descripcion = (this.bodega.descripcion || '').trim();
    this.bodega.tipo = Number(this.bodega.tipo || 1);
    this.bodega.estado = Number(this.bodega.estado || 1);

    if (this.bodega.nombre === '') {
      Swal.fire('Debe ingresar el nombre de la bodega', '', 'warning');
      return;
    }

    if (this.bodega.descripcion === '') {
      this.bodega.descripcion = this.bodega.nombre;
    }

    this.loading.show();
    this.productoService.setBodega(this.bodega).subscribe({
      next: (response: ApiResponse<GenericMutationPayload>) => {
        if (!response.ok) {
          Swal.fire('Error', response.error?.message ?? 'No fue posible guardar la bodega', 'error');
          return;
        }

        Swal.fire('Bodega creada con exito', '', 'success');
        this.bsModalRef.hide();
      },
      error: (error) => Swal.fire(this.productoService.getErrorMessage(error), '', 'error'),
      complete: () => this.loading.hide()
    });
  }

}
