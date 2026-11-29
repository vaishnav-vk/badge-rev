import { Injectable} from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
    providedIn:'root'
})
export class AuthService {
    private loginStatus=new (BehaviorSubject)<boolean>(false)

    loginStatus$=this.loginStatus.asObservable();

    login(username:string,password:string):boolean{
        if(username==='admin'&&password==='123'){
            this.loginStatus.next(true)
            return true
        }
        return false
    }
    logout():void{
        this.loginStatus.next(false)
    }
    isLoggedIn():boolean{
        return this.loginStatus.value
    }
}
