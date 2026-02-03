import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule, NgIf } from '@angular/common';


@Component({
  selector: 'app-home',
  standalone:true,
  imports: [MatFormFieldModule,
    MatInputModule,
    MatButtonModule,MatCheckboxModule,ReactiveFormsModule,NgIf,CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
loginForm: any;

}
