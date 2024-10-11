import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { DatabaseService } from '../../database.service';  // Ensure the path is correct

@Component({
  selector: 'app-driver-delete',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './driver-delete.component.html',
  styleUrls: ['./driver-delete.component.css']
})
export class DriverDeleteComponent {
  drivers: any[] = [];

  constructor(private databaseService: DatabaseService, private router: Router) {}

  ngOnInit() {
    this.loadDrivers();
  }

  // Load drivers from the service
  loadDrivers() {
    this.databaseService.getDrivers().subscribe(
      (data: any) => {
        this.drivers = data;
      },
      (error) => {
        console.error('Error fetching drivers:', error);
      }
    );
  }

  // Delete a driver using the service method
  deleteDriver(driverId: string) {
    if (confirm('Are you sure you want to delete this driver?')) {
      this.databaseService.deleteDriver(driverId).subscribe(
        () => {
          alert('Driver deleted successfully');
          this.router.navigate(['/drivers']);  // Redirect to list-drivers after deletion
        },
        (error) => {
          console.error('Error deleting driver:', error);
          alert('Error deleting driver');
        }
      );
    }
  }
}
