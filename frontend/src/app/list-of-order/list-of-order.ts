import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Data } from '../service/data'; 

export interface Product {
  _id?: string;
  id?: string | number;
  sellerId?: string;
  image: string;
  name: string;
  price: number | string;
  quantity: number | string;
  size: string;
}

@Component({
  selector: 'app-list-of-order',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './list-of-order.html',
  styleUrl: './list-of-order.css'
})
export class ListOfOrder implements OnInit {
  sellerId: string = '';
  products: Product[] = [];
  editingProduct: Product | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private service: Data,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      this.sellerId = params['sellerid'] || '';
      // this.loadProducts();
    });
  }

  loadProducts(): void {
    this.service.getProduct().subscribe({
      next: (res: Product[]) => {
        // Agar backend sellerId se filter nahi karta to yahan filter kar sakte hain
        this.products = this.sellerId
          ? res.filter((p) => !p.sellerId || p.sellerId === this.sellerId)
          : res;
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Failed to load products:', err)
    });
  }

  startEdit(item: Product): void {
    this.editingProduct = { ...item };
  }

  cancelEdit(): void {
    this.editingProduct = null;
  }

  saveUpdate(): void {
    if (!this.editingProduct) return;

    const productId = this.editingProduct._id ?? this.editingProduct.id;
    if (!productId) {
      console.error('Product ID missing');
      return;
    }

    this.service.updateProduct(productId, this.editingProduct).subscribe({
      next: () => {
        alert('Product update ho gaya!');
        this.editingProduct = null;
        this.loadProducts();
      },
      error: (err) => console.error('Update failed:', err)
    });
  }

  deleteItem(item: Product): void {
    const productId = item._id ?? item.id;
    if (!productId) return;

    if (confirm('Kya aap sach mein is product ko delete karna chahte hain?')) {
      this.service.deleteProduct(productId).subscribe({
        next: () => {
          alert('Product delete ho gaya!');
          this.loadProducts();
        },
        error: (err) => console.error('Delete failed:', err)
      });
    }
  }

  navigateToDashboard(): void {
    this.router.navigate(['/dashboard'], { queryParams: { sellerid: this.sellerId } });
  }

  navigateToAdd(): void {
    this.router.navigate(['/add'], { queryParams: { sellerid: this.sellerId } });
  }

  navigateToListOfOrder(): void {
    this.router.navigate(['/list-of-order'], { queryParams: { sellerid: this.sellerId } });
  }

  navigateToCart(): void {
    this.router.navigate(['/product-list'], { queryParams: { sellerid: this.sellerId } });
  }
}