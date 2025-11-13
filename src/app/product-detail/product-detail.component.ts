import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.css']
})
export class ProductDetailComponent implements OnInit {
  product: any;
  constructor(private route: ActivatedRoute, private http: HttpClient) { }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    this.http.get(`http://localhost:3000/api/products/${id}`).subscribe({
      next: (data) => {
        this.product = data;
        console.log('Product details:', this.product);
      },
      error: (error) => {
        console.error('Error fetching product details:', error);
      }
    });
  }

  addToCart(product: any) {
    console.log('Added to cart:', product);
    // Later connect to Cart service
  }
}
