import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { F1Service } from '../../services/f1';

@Component({
  selector: 'app-drivers',
  imports: [RouterLink],
  templateUrl: './drivers.html',
  styleUrl: './drivers.scss'
})
export class Drivers implements OnInit {

  drivers = signal<any[]>([]);
  loading = true;
  error = false;

  constructor(private f1Service: F1Service) {}

  ngOnInit(): void {
    this.f1Service.getCurrentDrivers().subscribe({
      next: (data) => {
        console.log('API RESPONSE:', data);
        console.log('DRIVERS ARRAY:', this.drivers());
        console.log('DRIVERS LENGTH:', this.drivers().length);

        this.drivers.set(data.drivers);

        this.loading = false;
      },

      error: (error) => {
        console.error('API ERROR:', error);

        this.error = true;
        this.loading = false;
      }
    });
  }
}
