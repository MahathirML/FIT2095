import { Component } from '@angular/core';
import { DatabaseService } from '../../database.service';  // Ensure the path is correct
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-driver-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './driver-list.component.html',
  styleUrls: ['./driver-list.component.css']
})
export class DriverListComponent {
  drivers: any[] = [];  // Holds the driver data

  constructor(private databaseService: DatabaseService) {}

  ngOnInit() {
    this.loadDrivers();  // Load drivers when the component is initialized
  }

  // Load drivers from the service
  loadDrivers() {
    this.databaseService.getDrivers().subscribe(
      (data: any) => {
        this.drivers = data;  // Assuming 'data' contains the array of drivers
      },
      (error) => {
        console.error('Error fetching drivers:', error);
      }
    );
  }
}
