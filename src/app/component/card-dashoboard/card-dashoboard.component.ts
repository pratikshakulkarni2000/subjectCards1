import { Component, OnInit } from '@angular/core';
import { Icricket } from 'src/app/models/cricket';
import { CardsService } from 'src/app/service/cards.service';
import { SnackbarService } from 'src/app/service/snackbar.service';

@Component({
  selector: 'app-card-dashoboard',
  templateUrl: './card-dashoboard.component.html',
  styleUrls: ['./card-dashoboard.component.scss']
})
export class CardDashoboardComponent implements OnInit {

  cardsArr : Array<Icricket> = []

  constructor(
    private _cardsService : CardsService,
    private _snackbar : SnackbarService
  ) { }

  ngOnInit(): void {
    this.fetchCards()
    this.onAdd()
    this.onUpdateCard()
    this.onRemoveCard()
  }

  trackByID (index : number , card : Icricket){
    return card.id
  }

  fetchCards(){
    this._cardsService.fetchAllData().subscribe({
      next : data => {
        console.log(data)
        this.cardsArr = data
        this._snackbar.opensnackbar(`Data fetched successfully!!!`)
      }
    })
  }


  onAdd(){
    this._cardsService.newCardObs$.subscribe({
      next : data => {
        console.log(data);
        this._snackbar.opensnackbar(`Added successfully!!!`)
        this.cardsArr.unshift(data)
      }
    })
  }


  onUpdateCard(){
    this._cardsService.updateCardObs$.subscribe({
      next : data => {
        let get = this.cardsArr.findIndex(u => u.id === data.id)
        this.cardsArr[get] = data
        this._snackbar.opensnackbar(`Updated successfully!!!`)

      }
    })
  }


  onRemoveCard(){
    this._cardsService.removeCardObs$.subscribe(res => {
      let get = this.cardsArr.findIndex(re => re.id === res)
      this.cardsArr.splice(get,1)      
      this._snackbar.opensnackbar(`Removed successfully!!!`)

    })
  }


}
