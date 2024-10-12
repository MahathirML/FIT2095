import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatabaseService } from '../../database.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-driver-add',
  standalone: true,
  imports: [FormsModule],  
  templateUrl: './driver-add.component.html',
  styleUrls: ['./driver-add.component.css']
})
export class DriverAddComponent {
  // Define the model for the form data
  driver = {
    driver_name: '',
    driver_department: 'Food',  // Default value
    driver_licence: '',
    driver_isActive: 'true'  // Default value
  };

  constructor(private databaseService: DatabaseService, private router: Router) { }

  // Method to handle form submission
  onSubmit() {
    // Call the service to add a driver
    this.databaseService.addDriver(this.driver).subscribe(
      (response) => {
        console.log('Driver added successfully!', response);
        this.router.navigate(['/drivers']);  // Redirect to list-drivers after deletion
      },
      (error) => {
        console.error('Error adding driver!', error);
        this.router.navigate(['/invalid-data']);
      }
    );
    }
}
