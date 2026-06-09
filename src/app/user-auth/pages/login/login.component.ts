import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  username: string;
  password: string;

  constructor(private router: Router) { }

  loginUser() {
    if (this.username == "karan@demo.com" && this.password == "1234") {
      // alert("Welcome to Dashboard")
      this.router.navigate(['/common-wrapper']);
    }
    else {
      alert("Wrong details")
    }

  }

  ngOnInit(): void {
  }
}
