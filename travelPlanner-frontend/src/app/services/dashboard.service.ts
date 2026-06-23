import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
api_url = 'http://localhost:8080';
  constructor(private http:HttpClient) { }
  getDashboard(){
   return this.http.get(`${this.api_url}/getDashboard`,{withCredentials:true});
  }
}
