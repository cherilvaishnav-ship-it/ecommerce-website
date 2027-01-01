import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export class Data {
    constructor(private http: HttpClient) { }
    userlog='http://localhost:3000/userlog'
    product='http://localhost:3000/product'
    addcart='http://localhost:3000/addcart'
    listoforder='http://localhost:3000/listoforder'
    getpro='http://localhost:3000/getpro'

    getuserdata() {
    return this.http.get(this.userlog);
  }

  adduser(data: any) {
    return this.http.post(this.userlog, data);
  }

  loginuser(data: { email: any; password: any }) {
    return this.http.get<any[]>(`${this.userlog}?email=${data.email}&password=${data.password}`);
  }

  getProduct(): Observable<any[]> {
    return this.http.get<any[]>(this.product);
  }

  addProduct(data: any) {
    return this.http.post(this.product, data);
  }

  updateProduct(id: any, data: any) {
    return this.http.put(`${this.product}/${id}`, data);
  }

  deleteProduct(id: any) {
    return this.http.delete(`${this.product}/${id}`);
  }

  placeOrder(data: any) {
    return this.http.post(this.listoforder, data);
  }

  getOrders(): Observable<any[]> {
    return this.http.get<any[]>(this.listoforder);
  }
}