import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProduitListClientComponent } from './produit-list-client.component';

describe('ProduitListClientComponent', () => {
  let component: ProduitListClientComponent;
  let fixture: ComponentFixture<ProduitListClientComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ProduitListClientComponent]
    });
    fixture = TestBed.createComponent(ProduitListClientComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
