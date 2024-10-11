import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';  // Import CommonModule for *ngFor
import { FormsModule } from '@angular/forms';
import { DatabaseService } from '../../database.service';

@Component({
  selector: 'app-package-add',
  standalone: true,
  imports: [CommonModule, FormsModule],  // Add CommonModule here
  templateUrl: './package-add.component.html',
  styleUrls: ['./package-add.component.css']
})
export class PackageAddComponent implements OnInit {
  package = {
    package_title: '',
    package_weight: '',
    package_destination: '',
    description: '',
    isAllocated: 'true',  // Default value
    driver_id: ''  // Holds the selected driver's ID
  };

  drivers: any[] = [];  // Array to hold the list of drivers

  constructor(private databaseService: DatabaseService) {}

  ngOnInit() {
    this.loadDrivers();  // Fetch drivers on component initialization
  }

  // Load available drivers from the service
  loadDrivers() {
    this.databaseService.getDrivers().subscribe(
      (data: any) => {
        this.drivers = data;  // Populate the drivers array
      },
      (error) => {
        console.error('Error fetching drivers:', error);
      }
    );
  }

  // Handle form submission
  onSubmit() {
    this.databaseService.addPackage(this.package).subscribe(
      (response) => {
        console.log('Package added successfully!', response);
        alert('Package added successfully!');
        this.resetForm();  // Optionally reset the form after submission
      },
      (error) => {
        console.error('Error adding package!', this.package, error);
        alert('Error adding package!');
      }
    );
  }

  // Optionally reset the form fields
  resetForm() {
    this.package = {
      package_title: '',
      package_weight: '',
      package_destination: '',
      description: '',
      isAllocated: 'true',
      driver_id: ''
    };
  }
}
