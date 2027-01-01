import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  constructor(private router: ActivatedRoute, private route: Router) {}
  sellerId: any;

  ngOnInit() {
    this.router.queryParams.subscribe((val) => {
      this.sellerId = val['sellerId'] || val['sellerid'] || '';
    });
  }

  navigatetoproducts() {
    this.route.navigate(['/list-of-order'], {
      queryParams: { sellerId: this.sellerId },
    });
  }

  navigatetoDashboard() {
    this.route.navigate(['/dashboard'], {
      queryParams: { sellerId: this.sellerId },
    });
  }

  navigatetoadd() {
    this.route.navigate(['/add'], {
      queryParams: { sellerId: this.sellerId },
    });
  }

  navigatetolistoforder() {
    this.route.navigate(['/list-of-order'], {
      queryParams: { sellerId: this.sellerId },
    });
  }
}