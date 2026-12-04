export type WarehouseTransferStatus = 'BORRADOR' | 'EN_TRANSITO' | 'RECIBIDO' | 'CANCELADO';

export interface WarehouseTransferItem {
  idProducto: string | number;
  cantidad: number;
  nombre?: string;
  barcode?: string;
}

export interface WarehouseTransfer {
  id: number;
  numero: string;
  id_bodega_origen: number;
  id_bodega_destino: number;
  bodega_origen?: string;
  bodega_destino?: string;
  descripcion: string;
  observaciones?: string;
  estado: WarehouseTransferStatus;
  usuario_creacion: number;
  fecha_creacion: string;
  usuario_despacho?: number;
  fecha_despacho?: string;
  usuario_recepcion?: number;
  fecha_recepcion?: string;
  productos_diferentes?: number;
  productos?: WarehouseTransferItem[];
  historial?: Array<{
    estado_anterior: WarehouseTransferStatus | null;
    estado_nuevo: WarehouseTransferStatus;
    usuario: number;
    fecha: string;
    observaciones?: string;
  }>;
}

export interface WarehouseTransferPayload {
  id_bodega_origen: number;
  id_bodega_destino: number;
  descripcion: string;
  observaciones: string;
  request_id: string;
  items: WarehouseTransferItem[];
}

export interface WarehouseTransferFilters {
  numero: string;
  estado: string;
  desde: string;
  hasta: string;
  producto: string;
  usuario: string;
  id_bodega_origen: string;
  id_bodega_destino: string;
}
