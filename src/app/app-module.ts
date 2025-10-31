import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { App } from './app';
import { Stats } from '../stats/stats';
import { HistoryTable } from '../list/history-table';
import { DnaForm } from '../dna/dna-form';
import { provideHttpClient } from '@angular/common/http';

@NgModule({
  declarations: [
    App,
    Stats,
    HistoryTable,
    DnaForm
  ],
  imports: [
    BrowserModule,
    FormsModule,
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient()
  ],
  bootstrap: [App]
})
export class AppModule { }
