import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';

import { ProductsApi } from '../../services/products-api';
import { ProductListResponse } from "../../models/product-list-response";
import { NavBar, Footer } from '../../../../shared/components';

@Component({
  selector: 'bajaj-products-list',
  imports: [CommonModule, RouterLink, NavBar, Footer],
  templateUrl: './products-list.html',
  styleUrl: './products-list.css',
})
export class ProductsList implements OnInit {
  private _productApi = inject(ProductsApi);
  protected readonly title: string = "Shopping! Shopping! Shopping!";
  protected product: ProductListResponse;
  private _subscription = new Subscription();
  protected isLoading = false;

  ngOnInit(): void {
    this.isLoading = true;
    this._productApi.getproducts().subscribe({
      next: data => {
        this.product = data;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  ngOnDestroy() {
    if (this._subscription) {
      this._subscription.unsubscribe();
    }
  }
}
