import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DatabaseService } from '../../database.service';
import { WeightToGramsPipe } from '../../pipes/weight-to-grams.pipe';

@Component({
  selector: 'app-package-list',
  standalone: true,
  imports: [CommonModule, WeightToGramsPipe],
  templateUrl: './package-list.component.html',
  styleUrls: ['./package-list.component.css']
})
export class PackageListComponent implements OnInit {
  packages: any[] = [];  // Holds the package data
  selectedDriver: any = null;  // Holds the data for the selected driver

  constructor(private databaseService: DatabaseService) {}

  ngOnInit(): void {
    this.loadPackages();  // Load packages when the component is initialized
  }

  // Load packages from the service
  loadPackages(): void {
    this.databaseService.getPackages().subscribe(
      (data: any) => {
        this.packages = data;  // Assuming 'data' contains the array of packages
      },
      (error) => {
        console.error('Error fetching packages:', error);
      }
    );
  }

  // Method to view driver details for a package
  viewDriver(driver: any): void {
    console.log(driver)
    // Check if a driver is allocated to the package
    if (driver) {
      this.databaseService.getDriverById(driver._id).subscribe(
        (data: any) => {
          this.selectedDriver = data;  // Assign the retrieved driver data
        },
        (error) => {
          console.error('Error fetching driver details:', error);
        }
      );
    } else {
      this.selectedDriver = null;  // If no driver is allocated, set to null
    }
  }
}
