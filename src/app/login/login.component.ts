import { Component } from '@angular/core';
import { DataService } from '../service/data.service';
import {FormsModule} from '@angular/forms'
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  constructor(private http:DataService,private router:Router){

  }

  account!:string;
  password!:string;

  back(){
    this.router.navigate(['/list']);
  }

  login(){
    let loginUrl = "http://localhost:8080/login";
    let login:accountInfo = {account:this.account,password:this.password}
    this.http.postApi(loginUrl,login).subscribe((res:any)=>
      console.log(res)
    )

    this.router.navigate(['/adminlist'])

  }

  reg(){
    let loginUrl = "http://localhost:8080/add_info";
    let reg:accountInfo = {account:this.account,password:this.password}
    this.http.postApi(loginUrl,reg).subscribe((res:any)=>
      console.log(res)
    )
  }

}

interface accountInfo{
  account:string;
  password:string;
}
