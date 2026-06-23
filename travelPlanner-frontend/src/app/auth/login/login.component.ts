import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { HttpParams, HttpHeaders } from '@angular/common/http';
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  loginForm = new FormGroup({
    email: new FormControl('', Validators.required),
    password: new FormControl('', Validators.required)
  });

  loading = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onLogin() {
  if (this.loginForm.invalid) return;

  const email = this.loginForm.value.email!;
  const password = this.loginForm.value.password!;

  this.authService.login(email, password).subscribe({

    next: (res: any) => {
      console.log("logged in:",res)
      alert("Login successful");
      this.router.navigate(['/dashboard']);
    },

    error: (err:any) => {
      
      alert(err?.body||"Some error occurred");
    }

  });

}
}