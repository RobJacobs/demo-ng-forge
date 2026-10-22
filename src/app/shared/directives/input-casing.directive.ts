import { Directive, HostListener, input, inject, effect, OnInit } from '@angular/core';
import { NgControl } from '@angular/forms';
import { isDefined } from '@tylertech/forge-core';
import { Utils } from '../utils';

@Directive({
  selector: '[appInputCasing]'
})
export class InputCasingDirective implements OnInit {
  private ngControl = inject(NgControl);

  @HostListener('input', ['$event'])
  public inputHandler(event: Event) {
    const target = event.target as HTMLInputElement;
    const start = target.selectionStart;
    this.casingHandler();
    target.setSelectionRange(start, start);
  }

  public readonly appInputCasing = input<'title' | 'sentence' | 'upper' | 'lower'>('upper');

  constructor() {
    effect(() => {
      this.casingHandler();
    });
  }

  public ngOnInit() {
    this.casingHandler();
  }

  private casingHandler() {
    if (isDefined(this.ngControl.control?.value)) {
      const value = this.ngControl.control.value;
      const transformValue = Utils.formatString(value, this.appInputCasing());
      if (value !== transformValue) {
        this.ngControl.control.setValue(Utils.formatString(this.ngControl.control?.value, this.appInputCasing()), { emitEvent: false, onlySelf: true });
      }
    }
  }
}
