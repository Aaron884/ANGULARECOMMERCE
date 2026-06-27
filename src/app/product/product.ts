import { ChangeDetectorRef, Component } from '@angular/core';
import { Card } from '../card/card';
import { ApiService } from '../api-service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product',
  imports: [Card],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
    data:any=[];
    id:any;
    constructor(private api:ApiService,private cdr:ChangeDetectorRef,private ar:ActivatedRoute){}
    ngOnInit(){
      this.id=this.ar.snapshot.params['id'];
      this.api.getAllProducts().subscribe((res:any)=>{
        this.data=res
        this.cdr.detectChanges()
      })
    }
}
