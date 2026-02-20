import { Component, inject, OnInit } from '@angular/core';
import { SpinnerService } from './service/spinner.service';



@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'subjectMovie1';

  isLoading : boolean = false

  private spinner = inject(SpinnerService)

  ngOnInit(): void {
    this.spinner.spinnerObs$.subscribe(res => {
      this.isLoading = res
    })
  }
}
