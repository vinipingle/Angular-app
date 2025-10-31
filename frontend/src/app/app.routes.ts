import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    loadComponent: () => import('./features/home/home').then(m => m.Home)
  },
  {
    path: 'products',
    loadComponent: () => import('./features/products/components/products-list/products-list').then(m => m.ProductsList)
  },
  {
    path: 'product/:id',
    loadComponent: () => import('./features/products/components/product-details/product-details').then(m => m.ProductDetails)
  },
  {
    path: 'categories',
    loadComponent: () => import('./features/categories/components/categories-list/categories-list').then(m => m.CategoriesList)
  },
  {
    path: 'category/:id',
    loadComponent: () => import('./features/categories/components/category-details/category-details').then(m => m.CategoryDetails)
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login').then(m => m.Login)
  },
  {
    path: 'register',
    loadComponent: () => import('./features/auth/register/register').then(m => m.Register)
  },
  {
    path: 'cart',
    loadComponent: () => import('./features/cart/cart/cart').then(m => m.Cart)
  },
  {
    path: 'orders',
    loadComponent: () => import('./features/orders/orders/orders').then(m => m.Orders)
  },
  {
    path: 'order/:id',
    loadComponent: () => import('./features/orders/order-details/order-details').then(m => m.OrderDetails)
  },
  {
    path: 'admin',
    loadComponent: () => import('./features/admin/admin-dashboard/admin-dashboard').then(m => m.AdminDashboard)
  },
  {
    path: '**',
    redirectTo: 'home'
  },
  // src/app/app.routes.ts
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login').then(m => m.Login)
  },
  {
  path: 'register',
  loadComponent: () => import('./features/auth/register/register').then(m => m.Register)
}
];
