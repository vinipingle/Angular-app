import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CartItem, CartService } from '../../services/cart.service';
import { Router } from '@angular/router';

@Component({
  selector: 'bajaj-nav-bar',
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.css',
})
export class NavBar {

 cartCount = 0;
  isMenuOpen = false;
  isSidebarOpen = false;
  isLoggedIn = false;
  isAccountDropdownOpen = false;

  constructor(private cartService: CartService, private router: Router) {
    this.cartService.cart$.subscribe((items: CartItem[]) => {
      this.cartCount = items.length;
    });
  }

  ngOnInit() {
    const token = localStorage.getItem('authToken');
    this.isLoggedIn = !!token;
  }

  toggleAccountDropdown(event: MouseEvent): void {
    event.stopPropagation();
    this.isAccountDropdownOpen = !this.isAccountDropdownOpen;
  }

  closeDropdown(): void {
    this.isAccountDropdownOpen = false;
  }

  logout(): void {
    localStorage.removeItem('authToken');
    this.isLoggedIn = false;
    this.closeDropdown();
    this.router.navigate(['/login']);
    alert('You have logged out successfully!');
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    const dropdownElement = document.querySelector('.nav-item.dropdown');

    // Close dropdown only if the click happened outside the dropdown
    if (dropdownElement && !dropdownElement.contains(target)) {
      this.isAccountDropdownOpen = false;
    }
  }

  protected toggleSidebar(): void {
  this.isSidebarOpen = !this.isSidebarOpen;
}

protected closeSidebar(): void {
  this.isSidebarOpen = false;
}

protected toggleMenu(): void {
  this.isMenuOpen = !this.isMenuOpen;
}

protected closeMenu(): void {
  this.isMenuOpen = false;
}


}
