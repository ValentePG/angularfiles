import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AbridorarquivoComponent } from './abridorarquivo.component';

describe('AbridorarquivoComponent', () => {
  let component: AbridorarquivoComponent;
  let fixture: ComponentFixture<AbridorarquivoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AbridorarquivoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AbridorarquivoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
