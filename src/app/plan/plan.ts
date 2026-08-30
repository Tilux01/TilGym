import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-plan',
  imports: [],
  templateUrl: './plan.html',
  styleUrl: './plan.css',
})
export class Plan {
constructor(private router: Router){}
  gotoPayment(){
    this.router.navigate(['/payment'])
  }
}
