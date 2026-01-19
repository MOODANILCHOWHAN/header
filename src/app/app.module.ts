import { NgModule ,CUSTOM_ELEMENTS_SCHEMA, Injector} from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { createCustomElement } from '@angular/elements';
import { AppComponent } from './app.component';
import {HttpClientModule} from '@angular/common/http'
import { RouterModule } from '@angular/router';
import { SharedHeader } from 'src/assets/headers/shared-header';
@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    RouterModule.forRoot([])
  ],
  providers: [],
  bootstrap: [AppComponent],

  schemas: [CUSTOM_ELEMENTS_SCHEMA]

})
export class AppModule {
  constructor(private injector: Injector) {}

  ngDoBootstrap() {
    const el = createCustomElement(SharedHeader, {
      injector: this.injector
    });
    customElements.define('SharedHeader', el);
  }
 }
