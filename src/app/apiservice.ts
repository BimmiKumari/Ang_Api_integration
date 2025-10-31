import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Booking } from './Booking.model';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class Apiservice {
  private apiUrl = 'https://localhost:7196/api/Bookings';
  constructor(private http: HttpClient) {}

  getBookings() {
    return this.http.get<any[]>(this.apiUrl);
  }
  createBooking(bookingData: Booking):Observable<Booking> {
    return this.http.post<Booking>(this.apiUrl, bookingData);
  }

  
}
