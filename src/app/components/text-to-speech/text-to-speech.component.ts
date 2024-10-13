import { Component, OnInit } from '@angular/core';
import { io } from 'socket.io-client';
import { DatabaseService } from '../../database.service';  // Assuming you're fetching drivers from a service
import { CommonModule } from '@angular/common';
import { SOCKET_IO_URL } from '../../../../models/constants';

@Component({
  selector: 'app-text-to-speech',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './text-to-speech.component.html',
  styleUrls: ['./text-to-speech.component.css']
})
export class TextToSpeechComponent implements OnInit {
  socket: any;
  drivers: any[] = [];  // To store the list of drivers
  audioSrc: string = ''; // To store the MP3 file URL

  constructor(private databaseService: DatabaseService) {
    this.socket = io(SOCKET_IO_URL);  // Connect to the Socket.io server
  }

  ngOnInit(): void {
    this.loadDrivers();  // Load drivers from the database

    // Listen for the text-to-speech audio response from the server
    this.socket.on('textToSpeechResult', (data: any) => {
      const backendUrl = SOCKET_IO_URL; // Backend URL
      const mp3Url = `${backendUrl}${data.mp3Url}`; // Full URL to MP3 file
      console.log('Received MP3 file URL:', mp3Url);
      this.audioSrc = mp3Url; // Store the URL for the audio player
    });
    

    // Handle any errors from the backend
    this.socket.on('textToSpeechError', (error: any) => {
      console.error('Text-to-Speech Error:', error);
    });
  }

  // Fetch drivers from the database
  loadDrivers(): void {
    this.databaseService.getDrivers().subscribe(
      (data: any) => {
        this.drivers = data;  // Populate the drivers array
      },
      (error) => {
        console.error('Error fetching drivers:', error);
      }
    );
  }

  // Emit the driver's license to the backend for text-to-speech conversion
  convertToSpeech(license: string): void {
    this.socket.emit('convertToSpeech', { driverLicense: license });
  }
}
