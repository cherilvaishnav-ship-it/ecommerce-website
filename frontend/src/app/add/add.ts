import { Component } from '@angular/core';
import { ActivatedRoute, Router,RouterLink } from '@angular/router';
import { Data } from '../service/data';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-add',
  styleUrl: './add.css',
  templateUrl: './add.html',
})
export class Add {
  sellerid: any;
  product = {
    image: '',
    name: '',
    price: '',
    quantity: '',
    size: '',
    sellerId: '',
  };

  constructor(
    private router: ActivatedRoute,
    private route: Router
    
  ) {}

  ngOnInit() {
    this.router.queryParams.subscribe((val) => {
      this.sellerid = val['sellerid'];
      this.product.sellerId = this.sellerid;
    });
  }

  saveProduct() {
    if (!this.product.name || !this.product.price) {
      alert('Please enter product name and price');
      return;
    }

    // this.service.addProduct(this.product).subscribe({
    //   next: () => {
    //     alert('Product successfully added!');
    //     this.product = {
    //       image: '',
    //       name: '',
    //       price: '',
    //       quantity: '',
    //       size: '',
    //       sellerId: this.sellerid,
    //     };
    //   },
    //   error: (err) => {
    //     console.error(err);
    //     alert('Error saving product. Check json-server.');
    //   },
    // });
  }

  navigatetolistoforder() {
    this.route.navigate(['/list-of-order'], { queryParams: { sellerid: this.sellerid } });
  }

  navigatetoapp() {
    this.route.navigate(['/add'], { queryParams: { sellerid: this.sellerid } });
  }

  navigatetodashboard() {
    this.route.navigate(['/dashboard'], { queryParams: { sellerid: this.sellerid } });
  }
}

