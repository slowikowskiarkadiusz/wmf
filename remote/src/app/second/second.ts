import { Component, ViewContainerRef } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ExampleModal } from '../example-modal/example-modal';
import { ChangeDetectionStrategy } from '@angular/core';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {provideNativeDateAdapter} from '@angular/material/core';

@Component({
  selector: 'app-second',
  imports: [MatButtonModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatDatepickerModule],
  templateUrl: './second.html',
  providers: [provideNativeDateAdapter()],
  styleUrl: './second.scss',
})
export class Second {
  constructor(private matDialog: MatDialog,
    private viewContainerRef: ViewContainerRef) { }

  huj() {
    this.matDialog.open(ExampleModal, { width: '200px', height: '200px', viewContainerRef: this.viewContainerRef });
  }
}
