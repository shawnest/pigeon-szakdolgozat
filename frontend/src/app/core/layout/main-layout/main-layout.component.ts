import { Component, OnInit } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
    selector: 'app-main-layout',
    templateUrl: './main-layout.component.html',
    styleUrls: ['./main-layout.component.scss']
})
export class MainLayoutComponent implements OnInit {
    items: MenuItem[] = [];
    userMenuItems: MenuItem[] = [];

    constructor(
        private authService: AuthService,
        private router: Router
    ) { }

    ngOnInit(): void {
        this.items = [
            {
                label: 'My Loft',
                icon: 'pi pi-fw pi-home',
                routerLink: '/my-loft'
            },
            {
                label: 'Races',
                icon: 'pi pi-fw pi-flag',
                routerLink: '/races'
            }
        ];

        this.userMenuItems = [
            {
                label: 'Profile',
                icon: 'pi pi-fw pi-user',
                command: () => {
                }
            },
            {
                separator: true
            },
            {
                label: 'Logout',
                icon: 'pi pi-fw pi-power-off',
                command: () => {
                    this.logout();
                }
            }
        ];
    }

    logout(): void {
        this.authService.logout().subscribe({
            next: () => {
                this.router.navigate(['/login']);
            },
            error: () => {
                this.router.navigate(['/login']);
            }
        });
    }
}
