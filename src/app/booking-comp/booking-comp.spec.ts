import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookingComp } from './booking-comp';

describe('BookingComp', () => {
  let component: BookingComp;
  let fixture: ComponentFixture<BookingComp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookingComp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BookingComp);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
