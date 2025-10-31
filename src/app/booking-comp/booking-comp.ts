import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Apiservice } from '../apiservice';
import { Booking } from '../Booking.model';
import { OnInit } from '@angular/core';
@Component({
  selector: 'app-booking-comp',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './booking-comp.html',
  styleUrls: ['./booking-comp.css'],
})
export class BookingComp implements OnInit {
  bookings: Booking[] = [];
  constructor(private apiService: Apiservice) {}

  ngOnInit(): void {
    this.apiService.getBookings().subscribe((data: Booking[]) => {
      this.bookings = data;
    });
  }
}
