import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';



@Injectable({
  providedIn: 'root'
})
export class DataService {

  constructor(private http:HttpClient ) {

  }

  private changePage$ = new Subject<number>();

  _changePage$ = this.changePage$.asObservable();


  getApi(url:string):any{
    return this.http.get(url);
  }

  postApi(url:string,postData:any):any{
    return this.http.post(url,postData);
  }

  putApi(url:string,putData:any):any{
    return this.http.put(url,putData);
  }

  delApi(url:string):any{
    return this.http.delete(url);
  }


  changePage(page:number){
    this.changePage$.next(page);
  }

  data!:Quest;
  ans!:string[];
  admin!:boolean;
  quest_id!:number;
  questionVoList!:quest[];

}


export interface Quest{
  id:number;
  title:string;
  description:string;
  startDate:string;
  endDate:string;
  questionVoList:quest[];
  publish?:boolean;
}

export interface Quiz{
  title:string;
  description:string;
  startDate:string;
  endDate:string;
  publish:boolean;
}

export interface createQuiz{
  quiz:Quiz;
  questionVoList:quest[];
}

export interface quest{
  questionId:number;
  type:string;
  required:boolean;
  name:string;
  optionsList:option[];
}

export interface option{
  optionName:string;
  code:number;
}


export const DATA: Quest[] = [{
  id: 1,
  title: '偶像團體大調查',
  description: '韓國偶像團體名氣',
  startDate: '2025-10-10',
  endDate: '2025-11-20',
  questionVoList:
    [
      {
        questionId: 1,
        type: 's',
        required: true,
        name: '女團大調查',
        optionsList:
          [
            {
              optionName: 'ILLIT',
              code: 1
            },
            {
              optionName: 'aespa',
              code: 2
            },
            {
              optionName: 'IVE',
              code: 3
            },
          ]
      },
      {
        questionId: 2,
        type: 'm',
        required: true,
        name: '女團成員大調查',
        optionsList:
          [
            {
              optionName: 'karina',
              code: 1
            },
            {
              optionName: 'winter',
              code: 2
            },
            {
              optionName: 'Lisa',
              code: 3
            },
          ]
      },
      {
        questionId: 3,
        type: 't',
        required: true,
        name: '男團大調查',
        optionsList:
          [
            {
              optionName: 'karina',
              code: 1
            }
          ]
      }
    ]
},{
  id: 2,
  title: '偶像團體調查',
  description: '韓國偶像團體名氣',
  startDate: '2025-09-15',
  endDate: '2025-10-08',
  questionVoList:
    [
      {
        questionId: 1,
        type: 's',
        required: true,
        name: '女團調查',
        optionsList:
          [
            {
              optionName: 'ILLIT',
              code: 1
            },
            {
              optionName: 'aespa',
              code: 2
            },
            {
              optionName: 'IVE',
              code: 3
            },
          ]
      },
      {
        questionId: 2,
        type: 'm',
        required: true,
        name: '女團成員調查',
        optionsList:
          [
            {
              optionName: 'karina',
              code: 1
            },
            {
              optionName: 'winter',
              code: 2
            },
            {
              optionName: 'Lisa',
              code: 3
            },
          ]
      }
    ]
}
]

