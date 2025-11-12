import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ListDeliveryComponent } from './list-delivery.component'; // ✅ Bon import

describe('ListDeliveryComponent', () => {
  let component: ListDeliveryComponent;
  let fixture: ComponentFixture<ListDeliveryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListDeliveryComponent] // ✅ Standalone component, donc dans imports
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListDeliveryComponent); // ✅ Bon nom
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy(); // ✅ Test correct
  });
});
