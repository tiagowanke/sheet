import { AfterViewInit, Component, ElementRef, OnInit, Renderer2, ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';



@Component({
  selector: 'app-root',
  standalone: true,
  imports: [],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements AfterViewInit {
  
  @ViewChild('sheetGrid', { static: true }) sheetGridElementRef!: ElementRef<HTMLDivElement>;

  cols = Array.from({length: 100});
  rows = Array.from({length: 100});

  constructor(private r2: Renderer2) {}

  ngAfterViewInit(): void {
    console.log('Total DOM elements:', document.getElementsByTagName('*').length);
  }

  onCellMouseEnter(row: number, col: number) {
    this.getAllRowCells(row).forEach(cell => {
      this.r2.addClass(cell, 'hover');
    });

    this.getAllColCells(col).forEach(cell => {
      this.r2.addClass(cell, 'hover');
    });
  }

  onCellMouseLeave(row: number, col: number) {
    this.getAllRowCells(row).forEach(cell => {
      this.r2.removeClass(cell, 'hover');
    });

    this.getAllColCells(col).forEach(cell => {
      this.r2.removeClass(cell, 'hover');
    });
  }


  private getAllRowCells(row: number): NodeListOf<HTMLDivElement> {
    return this.sheetGridElementRef.nativeElement.querySelectorAll(`.cell[row="${row}"]`);
  }

  private getAllColCells(col: number): NodeListOf<HTMLDivElement> {
    return this.sheetGridElementRef.nativeElement.querySelectorAll(`.cell[col="${col}"]`);
  }

}
