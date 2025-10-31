import { quest, option, DataService } from './../../service/data.service';
import { Component , inject} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatDialogTitle,MatDialogContent,MatDialogActions, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';



@Component({
  selector: 'app-dialog',
  imports: [FormsModule,MatDialogTitle,MatDialogContent,MatDialogActions],
  templateUrl: './dialog.component.html',
  styleUrl: './dialog.component.scss'
})
export class DialogComponent {

  constructor(private service:DataService){}

  readonly dialogRef = inject(MatDialogRef<DialogComponent>);
  readonly data = inject<any>(MAT_DIALOG_DATA);



  type!:string;
  quest!:quest;
  needed!:boolean;
  questName!:string;
  option1!:string;
  option2!:string;
  option!:option[];
  quest_id!:number;



  ngOnInit(): void {

    if(this.data.type == 's'){
      this.type = 's';
    }
    if(this.data.type == 'm'){
      this.type = 'm';
    }
    if(this.data.type == 't'){
      this.type = 't';
    }

    if(this.service.questionVoList){
      this.quest_id = this.service.questionVoList[this.service.questionVoList.length-1].questionId +1;
    }else{
      this.quest_id = 1;
    }

  }

  cancel(){
    this.dialogRef.close();
  }

  add(){
    if(!(this.type == "t")){
      this.option = [{optionName:this.option1,code:1},{optionName:this.option2,code:2}]
    }
    if(this.needed != true){
      this.needed = false;
    }
    this.quest = {questionId:this.quest_id,type:this.type,required:this.needed,name:this.questName,optionsList:this.option};
    if(!this.service.questionVoList){
      this.service.questionVoList = [];
    }
    this.service.questionVoList.push(this.quest);
    this.dialogRef.close(this.quest);
  }


}
