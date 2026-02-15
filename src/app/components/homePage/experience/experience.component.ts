import { Component } from '@angular/core';
import { CarouselModule } from 'ngx-owl-carousel-o';

@Component({
  selector: 'app-experience',
  imports: [CarouselModule],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.css',
})
export class ExperienceComponent {
  logos = [
    { src: 'images/Experience (1).svg', alt: 'Partner Logo 1' },
    { src: 'images/Experience (2).svg', alt: 'Partner Logo 2' },
    { src: 'images/Experience (4).svg', alt: 'Partner Logo 3' },
    { src: 'images/Experience (5).svg', alt: 'Partner Logo 4' },
    { src: 'images/Experience (6).svg', alt: 'Partner Logo 5' },
    { src: 'images/Experience (7).svg', alt: 'Partner Logo 6' },
    { src: 'images/Experience (8).svg', alt: 'Partner Logo 7' },
    { src: 'images/Experience (9).svg', alt: 'Partner Logo 8' },
    { src: 'images/Experience (10).svg', alt: 'Partner Logo 9' },
    { src: 'images/Experience (11).svg', alt: 'Partner Logo 10' },
    { src: 'images/Experience (12).svg', alt: 'Partner Logo 11' },
  ];

carouselOptions = {
  loop: true,
  margin: 20,
  autoplay: true,
  autoplayTimeout: 2500,
  autoplayHoverPause: true,
  responsive: {
    0: { items: 2 },
    576: { items: 3 },
    768: { items: 4 },
    992: { items: 5 },
    1200: { items: 6 },
  },
};

}
