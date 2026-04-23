import { Component, signal } from '@angular/core';
import { Country } from '../../interfaces/country.interface';
import { NgClass } from '@angular/common';
import { CountryCard } from '../country-card/country-card';
import { Controls } from '../controls/controls';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-content',
  imports: [RouterOutlet],
  templateUrl: './content.html',
  styleUrl: './content.css',
})
export class Content {
 
}
