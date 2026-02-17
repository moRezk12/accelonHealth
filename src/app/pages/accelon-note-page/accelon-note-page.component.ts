import { Component } from '@angular/core';
import { HeroAccelonNotesComponent } from "../../components/accelon-notes/hero-accelon-notes/hero-accelon-notes.component";
import { AccelonNotesDocumentationComponent } from "../../components/accelon-notes/accelon-notes-documentation/accelon-notes-documentation.component";

@Component({
  selector: 'app-accelon-note-page',
  imports: [HeroAccelonNotesComponent, AccelonNotesDocumentationComponent],
  templateUrl: './accelon-note-page.component.html',
  styleUrl: './accelon-note-page.component.css'
})
export class AccelonNotePageComponent {

}
