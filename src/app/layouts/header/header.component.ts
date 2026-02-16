import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  menuOpen = false;

  constructor(readonly router: Router) {}

  sections = [
    {
      label: 'Outsourcing Services',
      dropdown: [
        { label: 'Revenue cycle management', url: '/revenue-cycle-management' },
        { label: 'Healthcare consulting', url: '/healthcare-consulting' },
        { label: 'Medical contact center', url: '/medical-contact-center' },
      ],
      showDropdown: false,
    },
    {
      label: 'Technology Services',
      dropdown: [
        { label: 'AccelonNote', url: '/accelon-note' },
        { label: 'AccelonCode', url: '/accelon-code' },
        { label: 'AccelonAudit', url: '/accelon-audit' },
        { label: 'AccelonVoice', url: '/accelon-voice' },
        { label: 'AccelonBeauty', url: '/accelon-beauty' },
      ],
      showDropdown: false,
    },
    { url: '/case-studies', label: 'Case Studies' },
    { url: '/aboutUs', label: 'About us' },
    { url: '/contact', label: 'Contact' },
  ];

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  toggleDropdown(section: any) {
    section.showDropdown = !section.showDropdown;
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  isDropdownActive(dropdown: any[]): boolean {
    return dropdown.some((item) => this.router.url.startsWith(item.url));
  }

  showScrollBackGround = false;

  @HostListener('window:scroll')
  onWindowScroll() {
    this.showScrollBackGround = window.pageYOffset > 50;
  }
}
