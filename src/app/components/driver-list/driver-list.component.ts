import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DatabaseService } from '../../database.service';
import { UppercasePipe } from '../../pipes/uppercase.pipe';  // Import the pipe


@Component({
  selector: 'app-driver-list',
  standalone: true,
  imports: [CommonModule, UppercasePipe],
  templateUrl: './driver-list.component.html',
  styleUrls: ['./driver-list.component.css']
})
export class DriverListComponent implements OnInit {
  drivers: any[] = [];  // Holds the driver data
  packages: any[] = [];  // Holds the package data for the selected driver
  selectedDriver: any = null;  // Holds the data for the selected driver

  constructor(private databaseService: DatabaseService) {}

  ngOnInit(): void {
    this.loadDrivers();  // Load drivers when the component is initialized
  }

  // Load drivers from the service
  loadDrivers(): void {
    this.databaseService.getDrivers().subscribe(
      (data: any) => {
        this.drivers = data;  // Assuming 'data' contains the array of drivers
      },
      (error) => {
        console.error('Error fetching drivers:', error);
      }
    );
  }

  // Method to view packages assigned to a driver
  viewPackages(driverId: string): void {
    this.databaseService.getPackagesByDriverId(driverId).subscribe(
      (data: any) => {
        this.packages = data;  // Load packages for the selected driver
        this.selectedDriver = this.drivers.find(driver => driver._id === driverId);  // Find the selected driver details
      },
      (error) => {
        console.error('Error fetching packages:', error);
      }
    );
  }
}
