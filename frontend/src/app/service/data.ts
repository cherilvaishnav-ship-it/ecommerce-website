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

    getuserdata(){
        return this.http.get(this.userlog)
    }
    adduser(data:any){
        return this.http.post(this.userlog,data)
    }
    
    
    loginuser(data: {email: any; password: any}) {
    return this.http.get<any[]>(`${this.userlog}?email=${data.email}&password=${data.password}`);
  }

 getProduct(){
    return this.http.get(this.product);
 }

 addProduct(data:any){
    return this.http.post(this.product,data)
 }

 updateProduct(data:any){
    return this.http.post(this.product,data)
 }

 deleteProduct(id:any){
    return this.http.delete(this.product)
 }
}