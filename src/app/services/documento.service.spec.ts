import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { DocumentoService } from './documento.service';
import { ConfigService } from './config.service';
import { loading } from '../models/app.loading';
import { actions } from '../models/app.db.actions';
import { vistas } from '../models/app.db.view';

describe('DocumentoService', () => {
  let service: DocumentoService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        DocumentoService,
        {
          provide: ConfigService,
          useValue: {
            url: {
              action: '/action',
              actionDocumentos: '/documentos'
            }
          }
        },
        {
          provide: loading,
          useValue: {
            show: () => undefined,
            hide: () => undefined
          }
        }
      ]
    });

    service = TestBed.inject(DocumentoService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.removeItem('sis41254#2@');
  });

  it('should reuse a document request id across retries and rotate after success', () => {
    service.cerrarDocumento(77).subscribe();
    service.cerrarDocumento(77).subscribe();

    const requests = httpMock.match('/documentos');
    expect(requests.length).toBe(2);
    const first = requests[0];
    const second = requests[1];
    expect(first.request.body._request_id).toBe(second.request.body._request_id);

    first.flush({ ok: true, data: { documentoFinal: {} } });
    second.flush({ ok: true, data: { documentoFinal: {} } });

    service.cerrarDocumento(77).subscribe();
    const next = httpMock.expectOne('/documentos');
    expect(next.request.body._request_id).not.toBe(first.request.body._request_id);
  });

  it('should return standard documents by active box payload from backend', () => {
    let actualResponse: any;

    service.getDocumentosCaja().subscribe((response) => {
      actualResponse = response;
    });

    const req = httpMock.expectOne('/documentos');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({
      action: 'GET_DOCUMENTOS_USUARIO_ACTUAL_CAJA_ACTIVA'
    });

    req.flush({
      ok: true,
      data: {
        records: [{ orden: 99, estado: 1, idDocumentoFinal: 'FV-99' }],
        count: 1
      },
      error: null
    });

    expect(actualResponse.ok).toBeTrue();
    expect(actualResponse.data.count).toBe(1);
    expect(actualResponse.data.records[0].orden).toBe(99);
  });

  it('should request a deterministically ordered page of purchase documents', () => {
    service.getCompras(50, 25).subscribe();

    const req = httpMock.expectOne('/action');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({
      action: actions.actionSelect,
      _tabla: vistas.documentosCompra,
      _obj: ['objeto'],
      _columnas: ['objeto'],
      _orderBy: [['orden', 'DESC']],
      _limit: 26,
      _offset: 50
    });

    req.flush({ ok: true, data: { records: [], count: 0 }, error: null });
  });

  it('should return standard create document payload from backend', () => {
    let actualResponse: any;

    service.crearDocumento().subscribe((response) => {
      actualResponse = response;
    });

    const req = httpMock.expectOne('/documentos');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({
      action: 'CREAR_DOCUMENTO_POR_USUARIO'
    });

    req.flush({
      ok: true,
      data: {
        message: 'Documento creado correctamente',
        documentId: 123,
        records: [{ orden: 123, estado: 1 }],
        count: 1
      },
      error: null
    });

    expect(actualResponse.ok).toBeTrue();
    expect(actualResponse.data.documentId).toBe(123);
    expect(actualResponse.data.records[0].orden).toBe(123);
  });

  it('should extract backend error messages from standard error payload', () => {
    const message = service.getErrorMessage({
      error: {
        error: {
          code: 'DOCUMENTOS_ERROR',
          message: 'Documento no disponible'
        }
      }
    });

    expect(message).toBe('Documento no disponible');
  });
});
