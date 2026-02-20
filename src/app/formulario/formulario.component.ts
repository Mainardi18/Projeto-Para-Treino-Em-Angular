import { Component } from '@angular/core';
import { Tarefa } from '../Models/tarefa';
import { TarefaService } from '../tarefa.service';

@Component({
  selector: 'app-formulario',
  templateUrl: './formulario.component.html',
  styleUrls: ['./formulario.component.css']
})
export class FormularioComponent {
  public tarefa: {titulo: string, descricao: string, prazo: Date | null} = {titulo: '', descricao: '', prazo: null};

  constructor(private _tarefaService: TarefaService = new TarefaService()){}

  salvar(){
    if(this.tarefa.titulo && (this.tarefa.titulo.split(' '))){
      var tarefaEnvio: Tarefa = new Tarefa(this.tarefa);
      this._tarefaService.adicionarTarefa(tarefaEnvio);
      this.limpar();
    }
  }

  limpar(){
    this.tarefa.titulo = '';
    this.tarefa.descricao = '';
    this.tarefa.prazo = null;
  }
}
