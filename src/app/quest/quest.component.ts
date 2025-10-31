import { Subject } from 'rxjs';
import { Component } from '@angular/core';
import { DataService ,Quiz ,createQuiz} from '../service/data.service';
import { Quest } from '../service/data.service';
import { Router } from '@angular/router';
import { coerceStringArray } from '@angular/cdk/coercion';

@Component({
  selector: 'app-quest',
  imports: [],
  templateUrl: './quest.component.html',
  styleUrl: './quest.component.scss'
})
export class QuestComponent {

  constructor(private service:DataService,private router:Router){}

  data!:Quest;
  ans!:string [];
  admin!:boolean;

  ngOnInit(): void {
    this.data = this.service.data;
    this.admin = this.service.admin;
    if(!this.data){
      this.router.navigate(['/list']);
    }

    if(this.service.data && this.service.questionVoList){
      console.log(this.service.data);
      console.log(this.service.questionVoList);
    }

  }

  home(){
    this.router.navigate(['/list'])
  }

  check(){
    this.ans = [];
    for(let i = 0; i < this.data.questionVoList.length;i++){
      let check;
      check = document.getElementsByName(this.data.questionVoList[i].questionId.toString()) as NodeListOf<HTMLInputElement>;
      for(let j = 0;j < check.length;j++){
        if(check[j].checked){
          this.ans.push(this.data.questionVoList[i].optionsList[j].optionName)
        }
      }
      if(check.length == 1){
        this.ans.push(check[0].value)
        this.data.questionVoList[i].optionsList[0].optionName = check[0].value
      }
    }
    console.log(this.ans);

    this.service.ans = this.ans;
    this.router.navigate(['/check']);
  }

  save(){
    console.log(this.service.data);
    let NewQuiz:Quiz;
    let postQuiz:createQuiz;
    NewQuiz = {title:this.service.data.title,description:this.service.data.description,//
      startDate:this.service.data.startDate,endDate:this.service.data.endDate,publish:false}
    postQuiz = {quiz:NewQuiz,questionVoList:this.service.data.questionVoList}
    console.log(postQuiz);
    let loginUrl = "http://localhost:8080/quiz/create";
    this.service.postApi(loginUrl,postQuiz).subscribe((res:any)=>
      console.log(res)
    )
    this.router.navigate(['/adminlist']);
  }

  back(){
    this.router.navigate(['tabs/addquest']);
  }

}



