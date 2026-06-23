import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {

  registerForm = new FormGroup({
    name: new FormControl('', Validators.required),
    email: new FormControl('', Validators.required),
    password: new FormControl('', Validators.required),
    phone: new FormControl('', Validators.required)
  });

  constructor(private authService: AuthService,private router:Router) {}

  onRegister() {

    if (this.registerForm.invalid) {
      alert("Please fill all fields");
      return;
    }

    const registerData = this.registerForm.value;
console.log(registerData)
    this.authService.register(registerData).subscribe({

      next: (res:any) => {
        console.log(res)
        alert(res.body);
        this.router.navigate(['login']);
        

      },

      error: (err:any) => {
        console.log(err);
        alert(err.body || "Registration failed");

      }

    });

  }

}