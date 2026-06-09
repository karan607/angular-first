import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarMenuWrapperComponent } from './sidebar-menu-wrapper/sidebar-menu-wrapper.component';
import { RouterModule } from '@angular/router';




@NgModule({
  declarations: [
    SidebarMenuWrapperComponent
  ],
  imports: [
    CommonModule,
    RouterModule
  ],
  exports: [
    SidebarMenuWrapperComponent
  ]
})
export class SidebarMenuModule { }
