import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from "rxjs";

import { ProductDetailsResponse } from "../../models/product-details-response";
import { ProductsApi } from "../../services/products-api";
import { NavBar, Footer } from '../../../../shared/components';
import { CartService } from '../../../../shared/services/cart.service';

@Component({
  selector: 'bajaj-product-details',
  imports: [CommonModule, NavBar, Footer],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails implements OnInit {
  private _productsApi = inject(ProductsApi);
  private cartService = inject(CartService);
  private _subscription = new Subscription();
  protected product: ProductDetailsResponse | undefined;
  protected productId: string;
  protected isLoading = false;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.productId = params['id'];
      this.loadProduct();
    });
  }

  private loadProduct(): void {
    this.isLoading = true;
    this._subscription = this._productsApi.getProductDetails(this.productId).subscribe({
      next: (response) => {
        console.log('Loaded product:', response);
        this.product = response;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  protected addToCart(product: any): void {
  if (!product || !product._id) {
    console.error('Invalid product:', product);
    alert('Error: Product not found!');
    return;
  }

  this.cartService.addToCart(product);
}

  ngOnDestroy() {
    if (this._subscription) {
      this._subscription.unsubscribe();
    }
  }
}
