import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NavBar, Footer } from '../../../shared/components';
import { OrderService } from '../../../shared/services/order.service';

interface Order {
  _id: string;
  orderNumber: string;
  status: string;
  items: any[];
  totalAmount: number;
  createdAt: Date;
}

@Component({
  selector: 'bajaj-orders',
  imports: [CommonModule, RouterLink, NavBar, Footer],
  templateUrl: './orders.html',
  styleUrl: './orders.css'
})
export class Orders implements OnInit {
   protected orders: any[] = [];
  protected isLoading = true;

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  private loadOrders(): void {
    this.orderService.getOrders().subscribe({
      next: (data) => {
        this.orders = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error fetching orders:', err);
        this.isLoading = false;
      }
    });
  }

  protected getStatusClass(status: string): string {
    const statusClasses: any = {
      'Pending': 'warning',
      'Processing': 'info',
      'Shipped': 'primary',
      'Delivered': 'success',
      'Cancelled': 'danger'
    };
    return `badge bg-${statusClasses[status] || 'secondary'}`;
  }
}
