import { Component } from '@angular/core';
import { DatabaseService } from '../../database.service';  // Ensure the path is correct
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-driver-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './package-list.component.html',
  styleUrls: ['./package-list.component.css']
})
export class PackageListComponent {
  packages: any[] = [];  // Holds the driver data

  constructor(private databaseService: DatabaseService) {}

  ngOnInit() {
    this.loadpackages();  // Load packages when the component is initialized
  }

  // Load packages from the service
  loadpackages() {
    this.databaseService.getPackages().subscribe(
      (data: any) => {
        this.packages = data;  // Assuming 'data' contains the array of packages
      },
      (error) => {
        console.error('Error fetching packages:', error);
      }
    );
  }
}
