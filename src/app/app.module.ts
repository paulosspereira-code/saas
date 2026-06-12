import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { NgxSpinnerModule } from 'ngx-spinner';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { AppRoutingModule } from './app-routing.module';
import { SharedModule } from './shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MainLayoutComponent } from './pages/layouts/main-layout/main-layout.component';
import { MainHeaderComponent } from './pages/layouts/main-header/main-header.component';
import { ToastrModule } from 'ngx-toastr';
import { MasterLayoutComponent } from './pages/layouts/master-layout/master-layout.component';
import { MasterHeaderComponent } from './pages/layouts/master-header/master-header.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AuthInterceptor } from './core/helpers/auth-Interceptor';
import { HttpRequestInterceptor } from './core/helpers/http-request.interceptor';
import { IConfig, NgxMaskDirective, NgxMaskPipe, provideEnvironmentNgxMask, provideNgxMask } from 'ngx-mask';
import { registerLocaleData } from '@angular/common';
import ptBr from '@angular/common/locales/pt';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';
import { EstablishmentHeaderComponent } from './pages/layouts/establishment-header/establishment-header.component';
import { EstablishmentLayoutComponent } from './pages/layouts/establishment-layout/establishment-layout.component';
registerLocaleData(ptBr);
const maskConfig: Partial<IConfig> = {
  validation: false,
};
@NgModule({
  declarations: [

    AppComponent,
    MainLayoutComponent,
    MainHeaderComponent,
    MasterLayoutComponent,
    MasterHeaderComponent,
    EstablishmentHeaderComponent,
    EstablishmentLayoutComponent
  ],
  imports: [
BrowserModule,
BrowserAnimationsModule,
    AppRoutingModule,
    SharedModule,
    NgxSpinnerModule,
    HttpClientModule,
    ReactiveFormsModule,
    NgbModule,
    FormsModule,
    ToastrModule.forRoot(),
    NgxMaskDirective, NgxMaskPipe,
    NgMultiSelectDropDownModule.forRoot(),
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true },
    { provide: HTTP_INTERCEPTORS, useClass: HttpRequestInterceptor, multi: true },
    provideNgxMask(),
    provideEnvironmentNgxMask(maskConfig),
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
