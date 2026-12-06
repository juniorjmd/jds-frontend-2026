import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { AnularComponent } from './anular.component';
import { cajasServices } from 'src/app/services/Cajas.services';
import { DatosInicialesService } from 'src/app/services/DatosIniciales.services';
import { DocumentoService } from 'src/app/services/documento.service';

describe('AnularComponent', () => {
  let component: AnularComponent;
  let fixture: ComponentFixture<AnularComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AnularComponent],
      providers: [
        {
          provide: DatosInicialesService,
          useValue: { currentSucursal: of({}) }
        },
        { provide: cajasServices, useValue: {} },
        {
          provide: DocumentoService,
          useValue: {
            getDevolucionesSinUso: () => of({ ok: true, data: { count: 0, records: [] } })
          }
        }
      ]
    });
    fixture = TestBed.createComponent(AnularComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
