import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DnaForm } from './dna-form';

describe('DnaForm', () => {
  let component: DnaForm;
  let fixture: ComponentFixture<DnaForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DnaForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DnaForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
