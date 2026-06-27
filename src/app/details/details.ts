import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-detail',
  standalone: true,
  imports: [],
  templateUrl: './details.html',
  styleUrl: './details.css'
})
export class Detail {

  private route = inject(ActivatedRoute);
  private http = inject(HttpClient);
  private cdr = inject(ChangeDetectorRef);

  id: any;
  product: any;

  ngOnInit() {

    this.id = this.route.snapshot.params['id'];

    this.http
      .get(`https://fakestoreapi.com/products/${this.id}`)
      .subscribe((res:any) => {

        this.product = res;

        this.cdr.detectChanges();

      });

  }

}