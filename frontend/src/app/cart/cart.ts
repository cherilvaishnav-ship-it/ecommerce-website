import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Data } from '../service/data';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  cartList: any[] = [];

  constructor(private router: Router, private service: Data) {
    this.getCart();
  }

  getCart() {
    this.cartList = JSON.parse(localStorage.getItem('cart') || '[]');
  }

  increase(item: any) {
    if (item.quantity < 25) {
      item.quantity++;
      this.saveCart();
    } else {
      alert('Maximum quantity is 25');
    }
  }

  decrease(item: any) {
    if (item.quantity > 1) {
      item.quantity--;
      this.saveCart();
    }
  }

  remove(item: any) {
    this.cartList = this.cartList.filter((x) => x.id !== item.id);
    this.saveCart();
  }

  saveCart() {
    localStorage.setItem('cart', JSON.stringify(this.cartList));
  }

  getTotal() {
    return this.cartList.reduce((total, item) => total + Number(item.price) * item.quantity, 0);
  }

  placeOrder() {
    if (this.cartList.length === 0) return;
    this.cartList.forEach((item) => {
      this.service
        .placeOrder({
          name: item.name,
          quantity: String(item.quantity),
          price: Number(item.price),
          sellerid: item.sellerid || 'default',
          image: item.img || item.image || '',
          size: item.size || 'Free',
          count: item.quantity,
        })
        .subscribe();
    });
    localStorage.removeItem('cart');
    this.cartList = [];
    alert('Order placed successfully!');
    this.router.navigate(['/home']);
  }

  continueShopping() {
    this.router.navigate(['/home']);
  }

  shopNow() {
    this.router.navigate(['/home']);
  }

  openHome() {
    this.router.navigate(['/home']);
  }
}