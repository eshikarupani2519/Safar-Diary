// import { HttpClient, HttpHeaders } from '@angular/common/http';
// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class AuthService {

//   private baseUrl = 'http://localhost:8080/api/auth';

//   constructor(private http: HttpClient) {}

//   // login(data:any){

//   //   return this.http.post(`${this.baseUrl}/login`, data, {
//   //     withCredentials:true
//   //   });

//   // }

//   login(body: string, headers: HttpHeaders) {
//   return this.http.post(`${this.baseUrl}/login`, body, { headers });
// }

//   register(data:any){

//     return this.http.post(`${this.baseUrl}/register`, data);

//   }

// }


import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private baseUrl = 'http://localhost:8080/api/auth';

  private currentUserId: number | null = null;
  private currentUserEmail: string | null = null;

  constructor(private http: HttpClient) {}

  // ---------------- LOGIN ----------------
  login(body: string, headers: HttpHeaders) {
    return this.http.post(`${this.baseUrl}/login`, body, { headers, withCredentials: true });
  }

  // ---------------- REGISTER ----------------
  register(data: any) {
    return this.http.post(`${this.baseUrl}/register`, data);
  }

  // ---------------- GET CURRENT USER ----------------
 fetchCurrentUser(): Promise<void> {
    return this.http.get<{ userId: number, email: string }>(`${this.baseUrl}/me`, { withCredentials: true })
      .toPromise()
      .then(user => {
        if (user) {
          this.currentUserId = user.userId;
          this.currentUserEmail = user.email;
        }
      });
  }

  getCurrentUserId(): number | null {
    return this.currentUserId;
  }

  getCurrentUserEmail(): string | null {
    return this.currentUserEmail;
  }
}