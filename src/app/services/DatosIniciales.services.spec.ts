import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { DatosInicialesService } from './DatosIniciales.services';
import { ConfigService } from './config.service';
import { ParametrosModel } from '../models/parametros/parametros.model';

describe('DatosInicialesService', () => {
  let service: DatosInicialesService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    localStorage.removeItem('sis41254#2@');
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        DatosInicialesService,
        {
          provide: ConfigService,
          useValue: {
            url: {
              datosIniciales: '/datos-iniciales',
              httpOptionsSinAutorizacion: {
                headers: { 'Content-type': 'application/json' }
              }
            }
          }
        }
      ]
    });

    service = TestBed.inject(DatosInicialesService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.removeItem('sis41254#2@');
  });

  it('should unwrap principal branch data from standard api response', () => {
    let actualResponse: any;

    service.getPrincipalBranchBranding().subscribe((response) => {
      actualResponse = response;
    });

    const req = httpMock.expectOne('/datos-iniciales');
    expect(req.request.method).toBe('POST');
    expect(req.request.headers.has('Authorization')).toBeFalse();
    expect(req.request.body).toEqual({
      action: 'GET_SUCURSAL_PRINCIPAL_DATA'
    });

    req.flush({
      ok: true,
      data: {
        branches: [
          { nombre_suc: 'Principal', logo: 'logo.png' }
        ],
        count: 1
      },
      error: null
    });

    expect(actualResponse.length).toBe(1);
    expect(actualResponse[0].nombre_suc).toBe('Principal');
    expect(Object.keys(actualResponse[0]).sort()).toEqual(['logo', 'nombre_suc']);
  });

  it('should send the existing session token for authenticated branch context', () => {
    localStorage.setItem('sis41254#2@', 'session-token');

    service.getDatosIniSucursal().subscribe();

    const req = httpMock.expectOne('/datos-iniciales');
    expect(req.request.headers.get('Authorization')).toBe('Bearer session-token');
    expect(req.request.headers.get('X-Session-Token')).toBe('session-token');
    req.flush({
      ok: true,
      data: { branches: [], count: 0 },
      error: null
    });
  });

  it('should forward an existing token on the public branding route for server validation', () => {
    localStorage.setItem('sis41254#2@', 'expired-session');
    let actualStatus: number | undefined;

    service.getPrincipalBranchBranding().subscribe({
      error: (error) => actualStatus = error.status
    });

    const req = httpMock.expectOne('/datos-iniciales');
    expect(req.request.headers.get('Authorization')).toBe('Bearer expired-session');
    expect(req.request.headers.get('X-Session-Token')).toBe('expired-session');
    req.flush({}, { status: 401, statusText: 'Unauthorized' });

    expect(actualStatus).toBe(401);
  });

  it('should publish existence-parameter updates without changing the branch context', () => {
    const parametro = new ParametrosModel('VALIDAR_EXISTENCIA', 'boolean');
    const observed = { parametro: null as ParametrosModel | null };
    let branchContextEmissions = 0;
    service.parmValExistencia.subscribe((value) => observed.parametro = value);
    service.currentSucursal.subscribe(() => branchContextEmissions++);

    service.chageParametroExistencia(parametro);

    expect(observed.parametro).toBe(parametro);
    expect(branchContextEmissions).toBe(0);
  });

  it('should extract backend error messages from standard error payload', () => {
    const message = service.getErrorMessage({
      error: {
        error: {
          code: 'DATOS_INICIALES_ERROR',
          message: 'No existen valores iniciales para consultar'
        }
      }
    });

    expect(message).toBe('No existen valores iniciales para consultar');
  });
});
