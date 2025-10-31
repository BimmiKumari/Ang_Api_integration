import { Component } from '@angular/core';
import { Booking } from '../Booking.model';
import { Apiservice } from '../apiservice';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-create-booking',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './create-booking.html',
  styleUrls: ['./create-booking.css'],
})
export class CreateBooking {
 Bookingsamp:Booking={
   customerId : 0,
   customerName : "",
   eventId: 0,
   ticketId: 0,
   selectedDate: new Date().toISOString().split('T')[0],

   customerContactDetails: "",
   customerLocation: ""
 };
 constructor(private service:Apiservice,private router :Router) { }
  addBooking(){
   this.service.createBooking(this.Bookingsamp).subscribe({
     next: ()=>{
       console.log("Booking created successfully");
       this.router.navigate(['/bookings']);
     },
     error: (err) => {
       console.error('Create booking failed', err);
       // show a simple alert for now — replace with a nicer UI later
       alert('Failed to create booking: ' + (err.message || err.statusText || 'unknown error'));
     }
   });

  }
 }
