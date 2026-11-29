import { Component,inject ,OnInit} from '@angular/core';
import { ApiService } from '../api';
import { AuthService } from '../auth';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home implements OnInit {
  private apiService=inject(ApiService)
  private authService=inject(AuthService)
  private router=inject(Router)

  products:any[]=[];

  ngOnInit(): void {
    this.fetchProducts()
  }

  fetchProducts():void{
    this.apiService.getProducts().subscribe({
      next:(data:any)=>{
        this.products=data.products
      },
      error:(error:any)=>{
        console.log(error);
        
      }
    })
  }
  logout():void{
    this.authService.logout();
    this.router.navigate(['login'])
  }
}
