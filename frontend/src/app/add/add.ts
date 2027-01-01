import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Data } from '../service/data';

@Component({
  selector: 'app-add',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add.html',
  styleUrl: './add.css',
})
export class Add implements OnInit {
  sellerId: any;
  product = {
    image: '',
    name: '',
    price: '',
    quantity: '',
    size: '',
    sellerid: '',
  };

  constructor(
    private router: ActivatedRoute,
    private route: Router,
    private service: Data
  ) {}

  ngOnInit() {
    this.router.queryParams.subscribe((val) => {
      this.sellerId = val['sellerId'] || val['sellerid'] || '';
      this.product.sellerid = this.sellerId;
    });
  }

  saveProduct() {
    if (!this.product.name || !this.product.price) {
      alert('Please enter product name and price');
      return;
    }

    const payload = {
      ...this.product,
      price: Number(this.product.price),
      quantity: String(this.product.quantity || '1'),
      size: this.product.size || 'Free',
      image: this.product.image || 'https://placeholder.com',
      sellerid: this.sellerId || 'default',
    };

    this.service.addProduct(payload).subscribe({
      next: () => {
        alert('Product successfully added!');
        this.product = {
          image: '',
          name: '',
          price: '',
          quantity: '',
          size: '',
          sellerid: this.sellerId,
        };
      },
      error: (err) => {
        console.error(err);
        alert('Error saving product.');
      },
    });
  }

  navigatetolistoforder() {
    this.route.navigate(['/list-of-order'], { queryParams: { sellerId: this.sellerId } });
  }

  navigatetoapp() {
    this.route.navigate(['/add'], { queryParams: { sellerId: this.sellerId } });
  }

  navigatetodashboard() {
    this.route.navigate(['/dashboard'], { queryParams: { sellerId: this.sellerId } });
  }
}