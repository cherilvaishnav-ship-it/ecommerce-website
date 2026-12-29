import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { Data } from '../service/data';
import { form } from '@angular/forms/signals';
import { Dashboard } from '../dashboard/dashboard';
import { CommonModule, ɵnormalizeQueryParams } from '@angular/common';

@Component({
  imports: [FormsModule,],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  constructor(private service: Data, private route: Router) { }

isFound = true;
errorMessage = '';

newAccount() {
this.isFound = false;
this.errorMessage = '';
}

login(form: any) {
if (form.invalid) return console.log("not found");
;

this.errorMessage = '';  

this.service.loginuser(form.value).subscribe({  
  next: (response: any[]) => {  
    if (response && response.length > 0) {  
      this.navigateForUser(response[0]);  
    } else {  
      this.errorMessage = 'Invalid email or password.';  
    }  
  },  
  error: (error: any) => {  
    this.errorMessage = 'Login failed. Please try again.';  
  }  
});

}

signup(form: any) {
if (form.invalid) return;

this.errorMessage = '';  

this.service.adduser(form.value).subscribe({  
  next: (response: any) => {  
    const userData = response?.userlog ||  
                     response?.user ||  
                     response ||  
                     form.value;  

    this.navigateForUser(userData);  
  },  
  error: (error: any) => {  
    this.errorMessage =  
      error.error?.message || 'Sign up failed. Please try again.';  
  }  
});

}

private navigateForUser(user: any) {

if (!user) {  
  this.errorMessage = 'User data not received.';  
  return;  
}  

if (user.role === 'seller') {  
  this.route.navigate(['/dashboard'], {  
    queryParams: { sellerId: user.id }  
  });  
} else {  
  this.route.navigate(['/home'], {  
    queryParams: { data: JSON.stringify(user) }  
  });  
}

}
}

