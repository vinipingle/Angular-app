import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Category, CategoryListResponse } from '../models/category';
import { ProductListResponse } from '../../products/models/product-list-response';

@Injectable({
  providedIn: 'root'
})
export class CategoriesApi {
  private _baseUrl: string = 'http://localhost:9090/api';
  private _httpClient = inject(HttpClient);

  getCategories(): Observable<any> {
    return this._httpClient.get<any>(`${this._baseUrl}/categories`);
  }

  getCategoryById(id: string): Observable<{ success: boolean; data: Category }> {
    // Since there's no GET /api/categories/:id endpoint, 
    // fetch all categories and find the matching one
    return this.getCategories().pipe(
      map(response => {
        const category = (response.data || response).find((c: any) => c._id === id);
        if (category) {
          return { success: true, data: category };
        }
        // If not found, create a fallback category
        return { success: false, data: { _id: id, name: 'Unknown Category', slug: 'unknown' } as Category };
      })
    );
  }

  getProductsByCategory(categoryId: string): Observable<any> {
    return this._httpClient.get<any>(`${this._baseUrl}/products?categoryId=${categoryId}`);
  }
}

