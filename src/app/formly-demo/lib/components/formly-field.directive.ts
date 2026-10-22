import { Directive, ElementRef, inject, input, OnInit } from '@angular/core';
import { FormlyFieldConfig } from '@ngx-formly/core';
import { FormlyFieldPropsMerged } from '../formly.constants';

@Directive({
  // eslint-disable-next-line @angular-eslint/directive-selector
  selector: '[formlyField]'
})
export class FormlyFieldDirective implements OnInit {
  private elementRef = inject(ElementRef<HTMLElement>);
  public formlyField = input.required<FormlyFieldConfig<FormlyFieldPropsMerged>>();
  public ngOnInit() {
    this.formlyField().props.nativeElement = this.elementRef.nativeElement;
  }
}
