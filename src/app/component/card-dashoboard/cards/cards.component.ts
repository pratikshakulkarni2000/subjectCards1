import { Component, Input, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Icricket } from 'src/app/models/cricket';
import { CardsService } from 'src/app/service/cards.service';
import { GetConfirmComponent } from '../../get-confirm/get-confirm.component';

@Component({
  selector: 'app-cards',
  templateUrl: './cards.component.html',
  styleUrls: ['./cards.component.scss']
})
export class CardsComponent implements OnInit {

  @Input() data !: Icricket

  constructor(
    private _cardService : CardsService,
    private _dialog : MatDialog
  ) { }

  ngOnInit(): void {
  }

  onEdit(){
    this._cardService.setEditCards(this.data)
  }

  onRemove(){
    let matConfig = new MatDialogConfig()
    matConfig.data = `Are you sure to remove this Card?`
    matConfig.width = "500px"

    let matRef = this._dialog.open(GetConfirmComponent,matConfig)
    matRef.afterClosed().subscribe(res => {
      if(res) {
        this._cardService.removeCard(this.data.id).subscribe(data => {
          this._cardService.setRemoveCards(this.data.id)
        })
      }
    })
  }

}
