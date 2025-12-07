import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { MyLoftComponent } from './pages/my-loft/my-loft.component';

const routes: Routes = [
    {
        path: '',
        component: MyLoftComponent
    }
];

@NgModule({
    declarations: [
        MyLoftComponent
    ],
    imports: [
        SharedModule,
        RouterModule.forChild(routes)
    ]
})
export class DashboardModule { }
