import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { NavBar, Footer } from '../../../../shared/components';
import { CategoriesApi } from '../../services/categories-api';
import { Category } from '../../models/category';
import { ProductData } from '../../../products/models/product-data';

@Component({
  selector: 'bajaj-category-details',
  imports: [CommonModule, RouterLink, NavBar, Footer],
  templateUrl: './category-details.html',
  styleUrl: './category-details.css'
})
export class CategoryDetails implements OnInit {
  private _categoriesApi = inject(CategoriesApi);
  
  protected categoryId: string;
  protected category: Category | null = null;
  protected products: ProductData[] = [];
  protected isLoading = false;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.categoryId = params['id'];
      this.loadCategoryDetails();
    });
  }

  private loadCategoryDetails(): void {
    this.isLoading = true;
    
    // Fetch category details
    this._categoriesApi.getCategoryById(this.categoryId).subscribe({
      next: (response) => {
        this.category = response.data;
        
        // Fetch products in this category
        this._categoriesApi.getProductsByCategory(this.categoryId).subscribe({
          next: (productResponse) => {
            // Handle different response formats
            if (Array.isArray(productResponse)) {
              this.products = productResponse;
            } else if (productResponse && productResponse.products && Array.isArray(productResponse.products)) {
              this.products = productResponse.products;
            } else if (productResponse && productResponse.data && Array.isArray(productResponse.data)) {
              this.products = productResponse.data;
            } else {
              this.products = [];
            }
            this.isLoading = false;
          },
          error: (err) => {
            console.error('Error fetching products:', err);
            this.isLoading = false;
          }
        });
      },
      error: (err) => {
        console.error('Error fetching category:', err);
        this.isLoading = false;
      }
    });
  }
}
