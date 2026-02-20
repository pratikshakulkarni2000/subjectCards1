import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, Subject } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Icricket, Ires } from '../models/cricket';

@Injectable({
  providedIn: 'root'
})
export class CardsService {

  BASE_URL : string = environment.BASE_URL
  CARD_URL : string = `${this.BASE_URL}/cricket.json`

  constructor(
    private _httpClient : HttpClient
  ) { }

  private newCardsSubs$ : Subject<Icricket> = new Subject<Icricket>()
  newCardObs$ : Observable<Icricket> = this.newCardsSubs$.asObservable()
  setNewCards(c : Icricket){
    this.newCardsSubs$.next(c)
  }


    private editCardSub$ : Subject<Icricket> = new Subject<Icricket>()
  edirCardObs$ : Observable<Icricket> = this.editCardSub$.asObservable()
  setEditCards(c : Icricket){
    this.editCardSub$.next(c)
  }


    private removeCardSub$ : Subject<string> = new Subject<string>()
  removeCardObs$ : Observable<string> = this.removeCardSub$.asObservable()
  setRemoveCards(c : string){
    this.removeCardSub$.next(c)
  }

    private updateCardSub$ : Subject<Icricket> = new Subject<Icricket>()
  updateCardObs$ : Observable<Icricket> = this.updateCardSub$.asObservable()
  setUpdateCards(c : Icricket){
    this.updateCardSub$.next(c)
  }

  fetchAllData() : Observable<Icricket[]>{
    return this._httpClient.get<any>(this.CARD_URL).pipe(
      map(obj => {
        let arr : Array<Icricket> = []
        for(const key in obj){
          arr.unshift({...obj[key],id : key})
        }
        return arr
      })
    )
  }


  createCard(c : Icricket) : Observable<Ires> {
    return this._httpClient.post<any>(this.CARD_URL,c)
  }


  updateCard(up : Icricket) : Observable<Icricket>{
    let UPDATE_URL = `${this.BASE_URL}/cricket/${up.id}.json`
    return this._httpClient.patch<Icricket>(UPDATE_URL,up)
  }
  
  removeCard(id: string) : Observable<any>{
    let REMOVE_URL = `${this.BASE_URL}/cricket/${id}.json`
    return this._httpClient.delete<any>(REMOVE_URL)
  }
  

}
