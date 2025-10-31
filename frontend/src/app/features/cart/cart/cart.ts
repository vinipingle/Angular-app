import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NavBar, Footer } from '../../../shared/components';
import { CartItem, CartService } from '../../../shared/services/cart.service';


@Component({
  selector: 'bajaj-cart',
  imports: [CommonModule, RouterLink, NavBar, Footer],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart  implements OnInit {
  protected cartItems: CartItem[] = [];
  protected isLoading = false;

  constructor(private cartService: CartService) {}

 ngOnInit() {
    this.cartService.getCart().subscribe(items => {
      this.cartItems = items;
    });
  }
  protected removeItem(itemId: string): void {
    this.cartService.removeFromCart(itemId);
  }

  protected updateQuantity(itemId: string, quantity: number): void {
    this.cartService.updateQuantity(itemId, Number(quantity));
  }

  protected getTotal(): number {
    return this.cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }

  protected checkout(): void {
    alert('Proceeding to checkout!');
    this.cartService.clearCart();
  }
}
