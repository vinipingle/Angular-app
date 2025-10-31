import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { NavBar, Footer } from '../../../shared/components';

@Component({
  selector: 'bajaj-order-details',
  imports: [CommonModule, NavBar, Footer],
  templateUrl: './order-details.html',
  styleUrl: './order-details.css'
})
export class OrderDetails implements OnInit {
  protected orderId: string;
  protected order: any = null; // TODO: Connect to orders service
  protected isLoading = false;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.orderId = params['id'];
      this.loadOrderDetails();
    });
  }

  private loadOrderDetails(): void {
    // TODO: Fetch order details from service
    console.log('Loading order details for:', this.orderId);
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

