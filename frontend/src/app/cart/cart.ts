import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart {

  cartList: any[] = [];

  constructor(private router: Router) {
    this.getCart();
  }

  getCart() {
    this.cartList = JSON.parse(
      localStorage.getItem('cart') || '[]'
    );
  }

  increase(item: any) {

    if (item.quantity < 25) {
      item.quantity++;
      this.saveCart();
    }
    else {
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

    this.cartList = this.cartList.filter(
      x => x.id != item.id
    );

    this.saveCart();

  }

  saveCart() {
    localStorage.setItem(
      'cart',
      JSON.stringify(this.cartList)
    );
  }

  getTotal() {

    return this.cartList.reduce(
      (total, item) =>
        total + item.price * item.quantity,
      0
    );

  }

  continueShopping() {
    this.router.navigate(['/homee']);
  }

  shopNow() {
    this.router.navigate(['/homee']);
  }

  openHome(){
    this.router.navigate(['/home']);
  }
}