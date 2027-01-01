import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Data } from '../service/data';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  data: any = null;
  productList: any[] = [];

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private service: Data
  ) {}

  ngOnInit() {
    this.activatedRoute.queryParams.subscribe((res) => {
      if (res['data']) {
        try {
          this.data = JSON.parse(res['data']);
        } catch {
          this.data = null;
        }
      }
    });

    this.service.getProduct().subscribe({
      next: (res) => {
        this.productList = res;
      },
      error: (err) => console.error(err),
    });
  }

  addToCart(item: any) {
    let cartList = JSON.parse(localStorage.getItem('cart') || '[]');
    const itemId = item._id || item.id;
    let oldItem = cartList.find((x: any) => x.productId === itemId);

    if (oldItem) {
      if (oldItem.quantity < 25) {
        oldItem.quantity++;
      } else {
        alert('Maximum quantity is 25');
        return;
      }
    } else {
      cartList.push({
        id: itemId,
        productId: itemId,
        img: item.image || item.img,
        name: item.name,
        price: item.price,
        size: item.size,
        sellerid: item.sellerid || 'default',
        quantity: 1,
      });
    }

    localStorage.setItem('cart', JSON.stringify(cartList));
    alert(item.name + ' Added to Cart Successfully!');
  }

  openCart() {
    this.router.navigate(['/cart']);
  }
}