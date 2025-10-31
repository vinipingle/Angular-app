import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface CartItem {
  _id: string;
  name: string;
  description: string;
  image: string;
  price: number;
  quantity: number;
}


@Injectable({
  providedIn: 'root'
})
export class CartService {

private cartItems: CartItem[] = [];
 private orders: Order[] = []; 

  private cartSubject = new BehaviorSubject<CartItem[]>([]);
cart$ = this.cartSubject.asObservable();
  getCart() {
    return this.cartSubject.asObservable();
  }

  addToCart(product: any) {
    if (!product || !product._id) {
      console.error('Invalid product:', product);
      alert('Error: Cannot add undefined product!');
      return;
    }

    const existing = this.cartItems.find((i) => i._id === product._id);
    if (existing) {
      existing.quantity += 1;
    } else {
      this.cartItems.push({ ...product, quantity: 1 });
    }

    this.cartSubject.next(this.cartItems);
    alert(`${product.name} added to your cart`);
  }

  removeFromCart(productId: string) {
    this.cartItems = this.cartItems.filter((i) => i._id !== productId);
    this.cartSubject.next(this.cartItems);
  }

  updateQuantity(productId: string, quantity: number) {
    const item = this.cartItems.find((i) => i._id === productId);
    if (item) item.quantity = quantity;
    this.cartSubject.next(this.cartItems);
  }
   placeOrder() {
    const total = this.cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const order: Order = {
      id: Date.now().toString(),
      items: [...this.cartItems],
      total,
      date: new Date()
    };
    this.orders.push(order);
    this.orderSubject.next(this.orders);
    this.clearCart();
  }
 // ✅ Get all orders
  getOrders() {
    return this.orderSubject.asObservable();
  }

  

  clearCart() {
    this.cartItems = [];
    this.cartSubject.next(this.cartItems);
  }
}
