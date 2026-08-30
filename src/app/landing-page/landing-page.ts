import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-landing-page',
  imports: [],
  templateUrl: './landing-page.html',
  styleUrls: ['./landing-page.css', 'landing-page2.css'],
})
export class LandingPage {
  constructor(private router: Router) {}
  gotoSignIn(){
    this.router.navigate(["/signup"])
  }
}
