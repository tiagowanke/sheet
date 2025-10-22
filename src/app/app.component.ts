import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, OnInit, Renderer2, signal, ViewChild } from '@angular/core';
import { elementScroll, observeElementRect, observeElementOffset, Virtualizer, VirtualItem } from '@tanstack/virtual-core';



@Component({
  selector: 'app-root',
  standalone: true,
  imports: [],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent implements AfterViewInit {
  
  @ViewChild('viewPort', { static: true }) viewPortElementRef!: ElementRef<HTMLDivElement>;
  @ViewChild('sheetGrid', { static: true }) sheetGridElementRef!: ElementRef<HTMLDivElement>;

  cols = signal(Array.from({length: 50}));
  rows = signal(Array.from({length: 50}));

  vRows = signal<VirtualItem[]>([]);

  rowVirt!: Virtualizer<HTMLDivElement, Element>;

  constructor(
    private r2: Renderer2,
    private cdr: ChangeDetectorRef
  ) {}

  ngAfterViewInit(): void {
    // console.log('Total DOM elements:', document.getElementsByTagName('*').length);
    const myObserveElementOffset = (instance: any, callback: any) => {
      debugger;
    }

    const updateRows = () => {
      const items = this.rowVirt.getVirtualItems();
      this.vRows.set(items)
      // console.log('vRows updated', items);
      console.log(
        'scrollTop:', viewport.scrollTop,
        ' | range:', items[0]?.index, '-', items[items.length -1]?.index,
        ' | total: ', this.rowVirt.getTotalSize()
      )
    };

    const viewport = this.viewPortElementRef.nativeElement;
    
    console.log('viewport element:', viewport);
    this.rowVirt = new Virtualizer<HTMLDivElement, Element>({
      count: this.rows().length,
      getScrollElement: () => viewport,
      estimateSize: () => 20,
      scrollToFn: elementScroll,
      observeElementOffset,
      observeElementRect,
      overscan: 2,
      paddingStart: 37,
      initialRect: {
        width: viewport.clientWidth,
        height: viewport.clientHeight,
      },
      onChange: () => {
        console.log('rowVirt onChange triggered');
        updateRows();
      }
    });

    this.rowVirt.measure();




    // viewport.addEventListener('scroll', () => {
    //   requestAnimationFrame(()=> {
    //     this.rowVirt.measure();
    //     updateRows();
    //   })
    // });

    // requestAnimationFrame(() => {
    // });
    // this.rowVirt.measure();
    // this.rowVirt.calculateRange()
    updateRows();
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
