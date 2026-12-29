import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  constructor(private router: ActivatedRoute, private route: Router) { }
  sellerid: any

  ngOnInit() {
    this.router.queryParams.subscribe(val => {
      this.sellerid = val['sellerid']
    })
  }
  navigatetoproducts() {
    this.route.navigate(['/list-pro'], {
      queryParams: {
        sellerid: this.sellerid
      }
    })
  }

  navigatetodashboard(){
this.route.navigate(['/home'],{
  queryParams:{
    sellerid:this.sellerid
  }

})
  }  
navigatetoadd(){
this.route.navigate(['/add'],{
  queryParams:{
    sellerid:this.sellerid
  }
})
}        
navigatetolistoforder(){
this.route.navigate(['/list of order'],{

})
}
}
