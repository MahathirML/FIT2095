import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DatabaseService } from '../../database.service';  // Adjust the path as necessary
import { Router } from '@angular/router';  // For redirection

@Component({
  selector: 'app-package-update',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './package-update.component.html',
  styleUrls: ['./package-update.component.css']
})
export class PackageUpdateComponent implements OnInit {
  package = {
    _id: '',  // Package ID (will be selected from dropdown)
    package_destination: ''  // New destination
  };

  packages: any[] = [];  // Holds the list of packages

  constructor(private databaseService: DatabaseService, private router: Router) {}

  ngOnInit() {
    this.loadPackages();  // Load the list of packages when component initializes
  }

  // Load packages from the service to populate the dropdown
  loadPackages() {
    this.databaseService.getPackages().subscribe(
      (data: any) => {
        this.packages = data;  // Assign the list of packages to the 'packages' array
      },
      (error) => {
        console.error('Error fetching packages:', error);
      }
    );
  }

  // Handle form submission
  onSubmit() {
    this.databaseService.updatePackageDestination(this.package).subscribe(
      (response) => {
        console.log('Package updated successfully!', response);
        alert('Package updated successfully!');
        this.router.navigate(['/packages']);  // Redirect to list packages after successful update
      },
      (error) => {
        console.error('Error updating package!', error);
        alert('Error updating package!');
      }
    );
  }
}
