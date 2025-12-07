import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { CardModule } from 'primeng/card';
import { MessageModule } from 'primeng/message';
import { MessagesModule } from 'primeng/messages';
import { ToastModule } from 'primeng/toast';

import { MenubarModule } from 'primeng/menubar';
import { AvatarModule } from 'primeng/avatar';
import { MenuModule } from 'primeng/menu';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { TabViewModule } from 'primeng/tabview';
import { CalendarModule } from 'primeng/calendar';
import { ConfirmDialogModule } from 'primeng/confirmdialog';

import { RaceDatePipe } from './pipes/race-date.pipe';
import { DistancePipe } from './pipes/distance.pipe';
import { TimeUntilPipe } from './pipes/time-until.pipe';

import { InfoCardComponent } from './components/info-card/info-card.component';
import { StatusBadgeComponent } from './components/status-badge/status-badge.component';
import { EmptyStateComponent } from './components/empty-state/empty-state.component';
import { LoadingSpinnerComponent } from './components/loading-spinner/loading-spinner.component';

const PRIMENG_MODULES = [
  ButtonModule,
  InputTextModule,
  PasswordModule,
  CardModule,
  MessageModule,
  MessagesModule,
  ToastModule,
  MenubarModule,
  AvatarModule,
  MenuModule,
  ProgressSpinnerModule,
  TabViewModule,
  CalendarModule,
  ConfirmDialogModule
];

@NgModule({
  declarations: [
    RaceDatePipe,
    DistancePipe,
    TimeUntilPipe,
    InfoCardComponent,
    StatusBadgeComponent,
    EmptyStateComponent,
    LoadingSpinnerComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    ...PRIMENG_MODULES
  ],
  exports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    ...PRIMENG_MODULES,
    RaceDatePipe,
    DistancePipe,
    TimeUntilPipe,
    InfoCardComponent,
    StatusBadgeComponent,
    EmptyStateComponent,
    LoadingSpinnerComponent
  ]
})
export class SharedModule { }
