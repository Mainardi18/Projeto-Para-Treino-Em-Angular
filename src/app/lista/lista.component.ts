import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { Component, OnInit } from '@angular/core';
import { Tarefa } from '../Models/tarefa';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TarefaComponent } from '../tarefa/tarefa.component';
import { TarefaService } from '../tarefa.service';
import { combineLatest } from 'rxjs';
import { MatOptionModule } from "@angular/material/core";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from "@angular/material/input";
import { Subject } from 'rxjs';
import { debounceTime } from 'rxjs/operators';
import { MatDatepickerModule } from '@angular/material/datepicker';

@Component({
  standalone: true,
  imports: [MatCheckboxModule, CommonModule, FormsModule, TarefaComponent, MatOptionModule, MatFormFieldModule, MatSelectModule, MatInputModule, MatDatepickerModule],
  selector: 'app-lista',
  templateUrl: './lista.component.html',
  styleUrls: ['./lista.component.css']
})
export class ListaComponent implements OnInit{
  tarefas: Tarefa[] = [];
  tarefasFiltradas: Tarefa[] = [];
  conclusoes!: number;

  carregando: boolean = true;

  filtro: {titulo: string, conclusao: boolean | null, prazo: Date | null} = {
    titulo: '',
    conclusao: null,
    prazo: null
  }

  private buscaSubject = new Subject<string>();


  constructor(private _tarefaservice: TarefaService){
  }

  ngOnInit(): void {
    combineLatest([this._tarefaservice.tarefas$, this._tarefaservice.conclusoes$]).subscribe(([tarefas, conclusoes]) => {
      this.tarefas = tarefas;
      this.conclusoes = conclusoes;
      this.carregando = false;
      this.tarefasFiltradas = this.filtrar(tarefas, this.filtro)
    })

    this.tarefasFiltradas = this.tarefas;

    this.buscaSubject.pipe(debounceTime(300)).subscribe(valor =>
      this.tarefasFiltradas = this.filtrar(this.tarefas, this.filtro));
  }

  excluir(tarefa: Tarefa){
    this._tarefaservice.removerTarefa(tarefa.id);
  }

  concluir(tarefa: Tarefa){
    this._tarefaservice.concluirTarefa(tarefa.id);
  }

  filtrar(tarefas: Tarefa[], filtros: any): Tarefa[]{
    const tarefasFiltradas = tarefas.filter(tarefa => {

      if(filtros.titulo.trim() && !tarefa.titulo.toLowerCase().includes(filtros.titulo.toLowerCase())){
        return false;
      }

      if(filtros.conclusao !== null && tarefa.conclusao !== filtros.conclusao){
        return false;
      }

      if(filtros.prazo !== null){
        if(tarefa.prazo == null){
          return false;
        } else if(new Date(tarefa.prazo).getTime() > filtros.prazo.getTime()){
          return false;
        }

      }

      return true;
    });

    return tarefasFiltradas;
  }

  onChange(valor: string){
    this.buscaSubject.next(valor);
  }
}
