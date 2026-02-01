import {ChangeDetectionStrategy, Component, Input} from '@angular/core';
import { CommonModule } from '@angular/common';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import {MatListModule} from '@angular/material/list';
@Component({
  selector: 'app-card',
  imports: [MatCardModule, MatButtonModule, MatListModule,CommonModule],
  templateUrl: './card.html',
  styleUrl: './card.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Card {
  @Input() profile="";
  @Input() username="";
  @Input() role="";
  @Input() email="";
  @Input() birthDate="";
  @Input() phoneNumber = 0;
}
