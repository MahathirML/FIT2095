import { Component, OnInit } from '@angular/core';
import { DatabaseService } from '../../database.service';  // Ensure the path is correct
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-package-delete',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './package-delete.component.html',  // Make sure this points to the correct HTML file
  styleUrls: ['./package-delete.component.css']
})
export class PackageDeleteComponent implements OnInit {
  packages: any[] = [];  // Holds the list of packages

  constructor(private databaseService: DatabaseService, private router: Router) {}

  ngOnInit() {
    this.loadPackages();  // Load packages when the component is initialized
  }

  // Load packages from the service
  loadPackages() {
    this.databaseService.getPackages().subscribe(
      (data: any) => {
        this.packages = data;  // Assuming 'data' contains the array of packages
      },
      (error) => {
        console.error('Error fetching packages:', error);
      }
    );
  }

  // Delete a package using the service
  deletePackage(packageId: string) {
    if (confirm('Are you sure you want to delete this package?')) {
      this.databaseService.deletePackage(packageId).subscribe(
        () => {
          // Remove the deleted package from the list after a successful deletion
          this.packages = this.packages.filter(pkg => pkg._id !== packageId);
          alert('Package deleted successfully!');
          this.router.navigate(['/packages']);  // Redirect to list-drivers after deletion

        },
        (error) => {
          console.error('Error deleting package:', error);
          alert('Error deleting package!');
        }
      );
    }
  }
}
