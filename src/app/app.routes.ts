import { Routes } from '@angular/router';
import { BookingComp } from './booking-comp/booking-comp';
import { CreateBooking } from './create-booking/create-booking';
import { Login } from './login/login';
export const routes: Routes = [

    { path: 'bookings', component: BookingComp },
    { path: 'create-booking', component: CreateBooking },
    { path: 'login', component: Login },
    { path: '', redirectTo: '/login', pathMatch: 'full' }
];
