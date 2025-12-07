import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { RacesListComponent } from './pages/races-list/races-list.component';
import { RaceEntryComponent } from './pages/race-entry/race-entry.component';
import { RaceDetailsComponent } from './pages/race-details/race-details.component';
import { CreateRaceComponent } from './pages/create-race/create-race.component';

const routes: Routes = [
    {
        path: '',
        component: RacesListComponent
    },
    {
        path: 'create',
        component: CreateRaceComponent
    },
    {
        path: 'enter',
        component: RaceEntryComponent
    },
    {
        path: ':id',
        component: RaceDetailsComponent
    }
];

@NgModule({
    declarations: [
        RacesListComponent,
        RaceEntryComponent,
        RaceDetailsComponent,
        CreateRaceComponent
    ],
    imports: [
        SharedModule,
        RouterModule.forChild(routes)
    ]
})
export class RacesModule { }

