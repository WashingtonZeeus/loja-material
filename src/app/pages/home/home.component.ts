import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit {
  banners: string[] = [
    'assets/images/homepage/banner1.jpg',
    'assets/images/homepage/banner2.jpg',
    'assets/images/homepage/banner3.jpg',
  ];

  currentIndex: number = 0;
  interval: any;

  ngOnInit(): void {
    this.startAutoSlide();
  }

  nextSlide(): void {
    this.currentIndex = (this.currentIndex + 1) % this.banners.length;
  }

  prevSlide(): void {
    this.currentIndex =
      (this.currentIndex - 1 + this.banners.length) % this.banners.length;
  }

  startAutoSlide(): void {
    this.interval = setInterval(() => {
      this.nextSlide();
    }, 5000); // muda a cada 5 segundos
  }

  ngOnDestroy(): void {
    clearInterval(this.interval);
  }
}
