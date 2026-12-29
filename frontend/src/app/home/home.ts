import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {

  data: any = null;

  productList: any[] = [
    {
      id: 1,
      img: 'https://images.meesho.com/images/products/542575989/hteho_512.avif?width=360',
      name: 'Organza Saree',
      price: 9000,
      dis: 'Beautiful saree',
      size: 'Free Size',
      qty: 1
    },
    {
      id: 2,
      img: 'https://images.meesho.com/images/products/481263934/jcg7p_512.avif?width=360',
      name: 'Yellow Kurta Set',
      price: 700,
      dis: 'Beautiful kurta set',
      size: 'M',
      qty: 1
    },
    {
      id: 3,
      img: 'https://images.meesho.com/images/products/376687941/xnz24_512.avif?width=360',
      name: 'Black One Piece',
      price: 2500,
      dis: 'Stylish one piece',
      size: 'M',
      qty: 1
    },
    {
      id: 4,
      img: 'https://images.meesho.com/images/products/507398439/gv9it_512.avif?width=360',
      name: 'White Kurti',
      price: 400,
      dis: 'Beautiful white kurti',
      size: 'M',
      qty: 1
    },
    {
      id: 5,
      img: 'https://images.meesho.com/images/products/450851168/6jpde_512.avif?width=360',
      name: 'One Piece',
      price: 1500,
      dis: 'Stylish dress',
      size: 'M',
      qty: 1

    },

    {
      id: 6,
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRr2MDzBB1r52XFbmCLU3t5yHf3totehLCrdlgiiS9HqQ&s=10',
      name: 'black suit ',
      price: 2000,
      dis:' desi vibe',
      size:'M',
      qty:1
    },

    {
      id: 7,
      img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDTXXnfMHgRsRefWSdSmq0GBHbkBbts2Ew8Po_IZQKzQ&s=10',
      name:' indo-westren',
      price:3500 ,
      dis:' for wedding, ceremony and party',
      size: ' S',
      qty:1
    },

    {
      id: 8,
      img:' https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR18VSKiuyrW3JJxzdTMZeRRnUvZzApI_zxW4GASUDhzg&s=10',
      name:'multi-colour dress',
      price: 4000,
      dis:' beautiful multi-colour dress',
      size: 'freesize ',
      qty:1
    }
  ];

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit() {

    this.activatedRoute.queryParams.subscribe((res) => {

      if (res['data']) {
        try {
          this.data = JSON.parse(res['data']);
        }
        catch (error) {
          console.log('Invalid JSON data', error);
          this.data = null;
        }
      }
      else {
        this.data = null;
      }

      console.log(this.data);

    });

  }

  addToCart(item: any) {

    let cartList = JSON.parse(
      localStorage.getItem('cart') || '[]'
    );

    let oldItem = cartList.find(
      (x: any) => x.productId == item.id
    );

    if (oldItem) {

      if (oldItem.quantity < 25) {
        oldItem.quantity++;
      }
      else {
        alert('Maximum quantity is 25');
        return;
      }

    }
    else {

      cartList.push({
        id: item.id,
        productId: item.id,
        img: item.img,
        name: item.name,
        price: item.price,
        dis: item.dis,
        size: item.size,
        quantity: 1
      });

    }

    localStorage.setItem('cart', JSON.stringify(cartList));

    alert(item.name + 'Added to Cart Successfully!');

  }

  openCart(){
    this.router.navigate(['/cart']);
  }

 
}