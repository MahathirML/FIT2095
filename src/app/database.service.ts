import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

const httpOptions = {
  headers: new HttpHeaders({"Content-Type": "application/json"})
}
const API_URL = 'http://localhost:8080/33348162/Mahathir/api'

@Injectable({
  providedIn: 'root'
})
export class DatabaseService {

  constructor(private http: HttpClient) { } 

  addDriver(driver: any) {
    return this.http.post(API_URL + '/drivers/add', driver, httpOptions);
  }

  // Get all drivers
  getDrivers() {
    return this.http.get(API_URL + '/drivers', httpOptions);
  }

  // Delete a driver
  deleteDriver(driverId: string) {
    return this.http.delete(API_URL + '/drivers/delete', {
      headers: httpOptions.headers,
      body: { _id: driverId }  // Sending driverId as _id to match the API
    });
  }


  // Update a driver
  updateDriver(driver: any) {
    return this.http.put(API_URL + '/drivers/update', driver, httpOptions);
  }

  // Add a new package
  addPackage(pkg: any) {
    return this.http.post(API_URL + '/packages/add', pkg, httpOptions);
  }

  // Get all packages
  getPackages() {
    return this.http.get(API_URL + '/packages', httpOptions);
  }

  // Delete a package by ID
  deletePackage(packageId: string) {
    return this.http.delete(API_URL + `/packages/delete/${packageId}`, {
      headers: httpOptions.headers
    });
  }  

  // Update package destination
  updatePackageDestination(pkg: any) {
    return this.http.put(API_URL + '/packages/update', pkg, httpOptions);
  }

  getStats() {
    return this.http.get(API_URL + '/stats', httpOptions);
  }

getPackagesByDriverId(driverId: string) {
  return this.http.get(API_URL + `/packages/by-driver/${driverId}`, httpOptions);
}

getDriverById(driverId: string) {
  return this.http.get(API_URL + `/drivers/${driverId}`, httpOptions);
}


  }

