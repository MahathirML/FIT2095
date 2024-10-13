import { Component, OnInit } from '@angular/core';
import { io } from 'socket.io-client';
import { DatabaseService } from '../../database.service'; // Import the database service
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { SOCKET_IO_URL } from '../../../../models/constants';

@Component({
  selector: 'app-ai',
  standalone: true,
  imports: [FormsModule, CommonModule], 
  templateUrl: './ai.component.html',
  styleUrls: ['./ai.component.css']
})
export class AiComponent implements OnInit {
  socket: any;
  packages: any[] = [];  // Holds the list of packages from the database
  distanceResult: string = '';

  constructor(private databaseService: DatabaseService) {
    this.socket = io(SOCKET_IO_URL);  // Ensure your backend is running on this port
  }

  ngOnInit(): void {
    this.loadPackages();  // Fetch the packages from the database when the component initializes

    // Listen for distance calculation results from the backend
    this.socket.on('distanceResult', (data: any) => {
      this.distanceResult = `${data.distance}`;
    });

    // Handle errors
    this.socket.on('distanceError', (error: any) => {
      console.error('Distance calculation error:', error);
    });
  }

  // Fetch packages from the database
  loadPackages(): void {
    this.databaseService.getPackages().subscribe(
      (data: any) => {
        this.packages = data;  // Populate the packages array with data from the API
      },
      (error) => {
        console.error('Error fetching packages:', error);
      }
    );
  }

  // Emit the destination to the backend for distance calculation
  calculateDistance(destination: string): void {
    this.socket.emit('calculateDistance', { destination });
  }
}
