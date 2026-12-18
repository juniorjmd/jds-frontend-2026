import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { ApiResponse } from 'src/app/interfaces/api-response.interface';
import { GenericRecordsPayload } from 'src/app/interfaces/generic-response.interface';
import { loading } from 'src/app/models/app.loading';
import { CustomConsole } from 'src/app/models/CustomConsole';
import { establecimientoModel } from 'src/app/models/ventas/establecimientos.model';
import { cajasServices } from 'src/app/services/Cajas.services';

@Component({
  selector: 'app-establecimientos',
  templateUrl: './establecimientos.component.html',
  styleUrls: ['./establecimientos.component.css']
})
export class EstablecimientosComponent implements OnInit {
  establecimientos: establecimientoModel[] = [];
  filtroEstablecimientos = '';
  paginaActual = 1;
  tamanoPagina = 10;
  readonly tamanosPagina = [5, 10, 20, 50];

  constructor(
    private serviceCaja: cajasServices,
    private loading: loading,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.getEstablecimientos();
  }

  get establecimientosFiltrados(): establecimientoModel[] {
    const term = this.filtroEstablecimientos.trim().toLowerCase();
    if (term === '') {
      return this.establecimientos;
    }

    return this.establecimientos.filter((item) =>
      [
        item.nombre,
        item.descripcion,
        item.nombreTipo,
        item.NameBodegaStock,
        item.nombreUsuario,
        item.nombreEstado
      ]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(term))
    );
  }

  get totalPaginas(): number {
    return Math.max(1, Math.ceil(this.establecimientosFiltrados.length / this.tamanoPagina));
  }

  get establecimientosPaginados(): establecimientoModel[] {
    const start = (this.paginaActual - 1) * this.tamanoPagina;
    return this.establecimientosFiltrados.slice(start, start + this.tamanoPagina);
  }

  actualizarFiltro(): void {
    this.paginaActual = 1;
  }

  cambiarTamanoPagina(): void {
    this.paginaActual = 1;
  }

  irAPagina(page: number): void {
    this.paginaActual = Math.min(Math.max(page, 1), this.totalPaginas);
  }

  crearNuevo(): void {
    this.router.navigate(['/admin/establecimientos/nuevo']);
  }

  editar(item: establecimientoModel): void {
    this.router.navigate(['/admin/establecimientos/editar', item.id]);
  }

  getEstablecimientos(): void {
    this.loading.show();
    this.serviceCaja.getAllEstablecimientos().subscribe({
      next: (datos: ApiResponse<GenericRecordsPayload<establecimientoModel>>) => {
        CustomConsole.log(datos);
        this.establecimientos = datos.ok && datos.data.count > 0 ? datos.data.records ?? [] : [];
        this.serviceCaja.asignarEstablecimientos(this.establecimientos);
        this.paginaActual = 1;
      },
      error: (error) => {
        this.establecimientos = [];
        Swal.fire(this.serviceCaja.getErrorMessage(error), '', 'error');
      },
      complete: () => this.loading.hide()
    });
  }

  trackByEstablecimiento = (index: number, item: establecimientoModel): number | string =>
    item.id ?? `${item.nombre}-${index}`;
}
