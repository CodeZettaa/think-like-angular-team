import { Component, effect, linkedSignal, signal } from '@angular/core';

@Component({
  selector: 'app-linked-signal-demo',
  imports: [],
  templateUrl: './linked-signal-demo.html',
  styleUrl: './linked-signal-demo.scss',
})
export class LinkedSignalDemo {
  colors = signal(['Red', 'Blue', 'Green'])


  // xxx = linkedSignal(() => this.colors()[0])
  selectedColor = linkedSignal<string[], string | undefined>({
    source: this.colors,
    computation: (colors, previous) => {

      const previousColor = previous?.value

      if (previousColor !== undefined && colors.includes(previousColor)) {
        return previousColor
      }


      return colors[0]
    }
  })



  selectColor(color: string) {
    this.selectedColor.set(color)
  }

  changeProduct() {
    this.colors.set(['Yellow', 'Blue', 'Black'])
  }

  changeToAntherProduct() {
    this.colors.set(['Yellow', 'Black'])
  }

  clearColor() {
    this.colors.set([])
  }
}
