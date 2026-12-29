import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ListOfOrder } from './list-of-order';

describe('ListOfOrder', () => {
  let component: ListOfOrder;
  let fixture: ComponentFixture<ListOfOrder>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListOfOrder],
    }).compileComponents();

    fixture = TestBed.createComponent(ListOfOrder);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
