import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Icricket } from 'src/app/models/cricket';
import { CardsService } from 'src/app/service/cards.service';

@Component({
  selector: 'app-cards-form',
  templateUrl: './cards-form.component.html',
  styleUrls: ['./cards-form.component.scss']
})
export class CardsFormComponent implements OnInit {

  cardForm !: FormGroup
  isInEditMode : boolean = false
  editId !: string

  constructor(
    private _cardService : CardsService
  ) { }

  ngOnInit(): void {
    this.createForm()
    this.patchData()
  }

  createForm() {
    this.cardForm = new FormGroup({
      name : new FormControl(null,[Validators.required]),
      age : new FormControl(null,[Validators.required]),
      country : new FormControl(null,[Validators.required]),
      role : new FormControl(null,[Validators.required]),
      matches : new FormControl(null,[Validators.required]),
      wicket : new FormControl(null,[Validators.required]),
      image : new FormControl(null,[Validators.required])
    })
  }

  get f(){
    return this.cardForm.controls 
  }

  onSubmit(){
    if(this.cardForm.valid){
      let obj = this.cardForm.value
      console.log(obj);

      this._cardService.createCard(obj).subscribe({
        next : data => {
          console.log(data);
          this.cardForm.reset()
          
          this._cardService.setNewCards({...obj,id:data.name})
        }
      })
      
    }
  }


  patchData(){
    this._cardService.edirCardObs$.subscribe({
      next : data => {
        this.cardForm.patchValue(data)
        this.isInEditMode = true
        this.editId = data.id
      }
    })
  }


  onUpdate(){
    if(this.cardForm.valid){
      let obj : Icricket = {
        ...this.cardForm.value,
        id : this.editId
      }
      console.log(obj);

      this._cardService.updateCard(obj).subscribe({
        next : data => {
          this.isInEditMode = false
          this.cardForm.reset()
          this._cardService.setUpdateCards(obj)
        }
      })
      
    }
  }

}
