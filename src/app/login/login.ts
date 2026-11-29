import { Component,inject } from '@angular/core';
import { AuthService } from '../auth';
import { Router } from '@angular/router';
import { ReactiveFormsModule,Validators,FormGroup,FormControl } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private authService=inject(AuthService);
  private router=inject(Router)

  errorMessage='';

  loginForm=new FormGroup({
    username:new FormControl('',Validators.required),
    password:new FormControl('',Validators.required)
  })
  onLogin():void{
    if(this.loginForm.invalid){
      return
    }
    const username=this.loginForm.value.username??'';
    const password=this.loginForm.value.password??'';

    const result=this.authService.login(username,password)
    if(result){
      this.router.navigate(['home'])
    }else{
      this.errorMessage='error'
    }

  }
}
