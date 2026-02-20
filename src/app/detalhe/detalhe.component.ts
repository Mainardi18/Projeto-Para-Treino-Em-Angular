import { Component, Input, OnInit } from '@angular/core';
import { Tarefa } from '../Models/tarefa';
import { ActivatedRoute } from '@angular/router';
import { TarefaService } from '../tarefa.service';

@Component({
  selector: 'app-detalhe',
  templateUrl: './detalhe.component.html',
  styleUrls: ['./detalhe.component.css']
})
export class DetalheComponent implements OnInit{
  @Input() tarefa!: Tarefa;

  vencimento: boolean = true;

  constructor(private route: ActivatedRoute, private _tarefaService: TarefaService){}

  ngOnInit(): void {
    this.tarefa = this._tarefaService.buscarTarefaPorID(Number(this.route.snapshot.paramMap.get('id')));

    if (this.tarefa.prazo) {
      this.vencimento = new Date(this.tarefa.prazo) >= new Date();
    }
  }

  atualizar(){
    this._tarefaService.atualizarTarefa(this.tarefa);
  }
}
