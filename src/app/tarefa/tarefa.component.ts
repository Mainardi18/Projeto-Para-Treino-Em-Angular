import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Tarefa } from '../Models/tarefa';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { FormsModule } from '@angular/forms';
import { _MatCheckboxRequiredValidatorModule } from "@angular/material/checkbox";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { AppRoutingModule } from "../app-routing.module";
import { MatCardModule } from "@angular/material/card";

@Component({
  standalone: true,
  imports: [
    MatToolbarModule,
    CommonModule,
    _MatCheckboxRequiredValidatorModule,
    MatCheckboxModule,
    FormsModule,
    MatButtonModule,
    MatIconModule,
    AppRoutingModule,
    MatCardModule
],
  selector: 'app-tarefa',
  templateUrl: './tarefa.component.html',
  styleUrls: ['./tarefa.component.css']
})
export class TarefaComponent {
  @Input() tarefa!: Tarefa;

  @Output() exclusao: EventEmitter<Tarefa> = new EventEmitter();
  @Output() conclusao: EventEmitter<Tarefa> = new EventEmitter();

  constructor(){}

  concluirTarefa(){
    this.conclusao.emit(this.tarefa);
  }

  excluir(){
    this.exclusao.emit(this.tarefa);
  }
}
