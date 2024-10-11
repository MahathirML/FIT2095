import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DatabaseService } from '../../database.service';  // Adjust the path as necessary
import { Router } from '@angular/router';  // For redirection

@Component({
  selector: 'app-driver-update',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './driver-update.component.html',
  styleUrls: ['./driver-update.component.css']
})
export class DriverUpdateComponent implements OnInit {
  driver = {
    _id: '',  // Driver ID (will be selected from dropdown)
    driver_licence: '',
    driver_department: 'Food'  // Default department
  };

  drivers: any[] = [];  // Holds the list of drivers

  constructor(private databaseService: DatabaseService, private router: Router) {}

  ngOnInit() {
    this.loadDrivers();  // Load the list of drivers when component initializes
  }

  // Load drivers from the service to populate the dropdown
  loadDrivers() {
    this.databaseService.getDrivers().subscribe(
      (data: any) => {
        this.drivers = data;  // Assign the list of drivers to the 'drivers' array
      },
      (error) => {
        console.error('Error fetching drivers:', error);
      }
    );
  }

  // Handle form submission
  onSubmit() {
    this.databaseService.updateDriver(this.driver).subscribe(
      (response) => {
        console.log('Driver updated successfully!', response);
        alert('Driver updated successfully!');
        this.router.navigate(['/drivers']);  // Redirect to list drivers after successful update
      },
      (error) => {
        console.error('Error updating driver!', error);
        alert('Error updating driver!');
      }
    );
  }
}
