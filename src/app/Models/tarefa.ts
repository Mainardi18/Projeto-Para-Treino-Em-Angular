export class Tarefa {
  id!: number;
  titulo!: string;
  descricao!: string;
  conclusao!: boolean;
  dataCriacao!: Date;
  prazo!: Date | null;

  constructor(tarefa: {titulo: string, descricao: string, prazo: Date | null}){
    this.id = Date.now();
    this.conclusao = false;
    this.dataCriacao = new Date();
    this.titulo = tarefa.titulo
    this.descricao = tarefa.descricao;
    this.prazo = tarefa.prazo;
  }
}
