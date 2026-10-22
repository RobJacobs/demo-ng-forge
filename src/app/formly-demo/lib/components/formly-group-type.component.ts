import { Component, ChangeDetectionStrategy } from '@angular/core';
import { FieldGroupTypeConfig, FieldType, FormlyModule } from '@ngx-formly/core';
import { FORMLY_COMPONENT_TYPES_CONTAINER, FormlyFieldPropsBase } from '../formly.constants';
import { FormlyFieldDirective } from './formly-field.directive';

@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'formly-group',
  template: `
    @for (field of field.fieldGroup; track i; let i = $index) {
      @if (!field.type?.length || containerComponents.includes($any(field).type)) {
        <formly-field
          [field]="field"
          [formlyField]="field"
          [formlyAttributes]="field"
          [class.formly--container-block]="containerComponents.includes($any(field).type)"
        ></formly-field>
      } @else {
        <formly-field [field]="field" [formlyField]="field"></formly-field>
      }
    }
    <ng-content></ng-content>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [FormlyModule, FormlyFieldDirective]
})
export class FormlyGroupTypeComponent extends FieldType<FieldGroupTypeConfig<FormlyFieldPropsBase>> {
  public containerComponents = FORMLY_COMPONENT_TYPES_CONTAINER;
}
