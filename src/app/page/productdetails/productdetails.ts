import { Component } from '@angular/core';
import { ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FakeApi } from '../../fake-api';

@Component({
  selector: 'app-productdetails',
  imports: [],
  templateUrl: './productdetails.html',
  styleUrl: './productdetails.css',
})
export class Productdetails {
  productDetails: any;
  id:any;
  
  constructor(private api: FakeApi, private cdr: ChangeDetectorRef,private route: ActivatedRoute) {}
    ngOnInit() {
     this.id = this.route.snapshot.paramMap.get('id');
      this.api.getFakeProductById(this.id).subscribe((res: any) => {
        this.productDetails = res;
        this.cdr.detectChanges();
      });
    }

}
