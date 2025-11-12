import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Package } from '../models/package.model';

@Injectable({
  providedIn: 'root'
})
export class PackageService {
  private apiUrl = 'http://localhost:8081/package';

  constructor(private http: HttpClient) {}

  addPackage(userId: string, pkg: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/user/${userId}/add`, pkg);
  }

  getAllPackages(): Observable<Package[]> {
    return this.http.get<Package[]>(`${this.apiUrl}`);
  }

  deletePackage(idPackage: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${idPackage}`);
  }

  updatePackage(id: number, pkg: Package): Observable<Package> {
    return this.http.put<Package>(`${this.apiUrl}/${id}`, pkg);
  }

  getPackageById(id: number): Observable<Package> {
    return this.http.get<Package>(`${this.apiUrl}/${id}`);
  }
  getPackagesByUser(userId: string): Observable<Package[]> {
    return this.http.get<Package[]>(`${this.apiUrl}/user/${userId}`);
  }
}
