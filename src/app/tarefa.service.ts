import { BehaviorSubject, Observable } from 'rxjs';
import { Tarefa } from './Models/tarefa';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TarefaService {
  private _tarefas: Tarefa[] = [];
  private tarefas = new BehaviorSubject<Tarefa[]>([]);
  private _conclusoes: number = 0;
  private conclusoes = new BehaviorSubject<number>(0);

  constructor(){
    this.carregar();
  }

  get tarefas$(): Observable<Tarefa[]>{
    return this.tarefas.asObservable();
  }

  get conclusoes$(): Observable<number>{
    return this.conclusoes.asObservable();
  }

  getTarefas(): Tarefa[] {
    return this._tarefas;
  }

  getConclusoes(): number {
    return this._conclusoes;
  }

  adicionarTarefa(tarefa: Tarefa) {
    this._tarefas.push(tarefa);
    this.tarefas.next(this._tarefas);
    this.salvar();
  }

  atualizarTarefa(tarefa: Tarefa){
    this.removerTarefa(tarefa.id);
    this.adicionarTarefa(tarefa);
  }

  buscarTarefaPorID(id: number): Tarefa {
    const tarefa = this._tarefas.find(t => t.id == id);
    if(tarefa){
      return tarefa;
    }else{
      throw new Error("Tarefa Não Encontrada");
    }
  }

  concluirTarefa(id: number) {
    const tarefa = this._tarefas.find(t => t.id == id);
    if(tarefa){
      this.tarefas.next(this._tarefas);
      const count = this._tarefas.filter(t => t.conclusao).length;
      this.conclusoes.next(count);
      this.salvar();
    }
  }

  removerTarefa(id: number){
    this._tarefas = this._tarefas.filter(t => t.id !== id);
    const count = this._tarefas.filter(t => t.conclusao).length;
    this.conclusoes.next(count);
    this.tarefas.next(this._tarefas);
    this.salvar();
  }

  private salvar(){
    localStorage.setItem("tarefas", JSON.stringify(this._tarefas));
  }

  private carregar(){
    const storage = localStorage.getItem("tarefas");
    if (storage) {
      const dados = JSON.parse(storage);
      this._tarefas = Array.isArray(dados) ? dados : [];
    } else {
      this._tarefas = [];
    }

    this._conclusoes = this._tarefas.filter(t => t.conclusao).length;

    this.tarefas.next(this._tarefas);
    this.conclusoes.next(this._conclusoes);
  }
}
