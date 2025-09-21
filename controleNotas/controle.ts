import { Aluno } from "./aluno";

export class Controle {
  // A lista privada que armazena todos os objetos Aluno.
  private _alunos: Aluno[] = [];

  // Método para adicionar um novo aluno à lista
  public adicionarAluno(nome: string): void {
    const novoAluno = new Aluno(nome);
    this._alunos.push(novoAluno);
    console.log(`🎉 Aluno(a) ${nome} foi adicionado(a) com sucesso!`);
  }

  // Método para encontrar um aluno pelo nome
  public buscarAluno(nome: string): Aluno | undefined {
    return this._alunos.find(aluno => aluno.nome.toLowerCase() === nome.toLowerCase());
  }

  // Método para exibir a melhor média entre todos os alunos
  public exibirMelhorMedia(): void {
    if (this._alunos.length === 0) {
      console.log("Nenhum aluno registrado para calcular a melhor média.");
      return;
    }

    let melhorAluno: Aluno | null = null;
    let melhorMedia: number = -1;

    // Itera sobre a lista de alunos para encontrar a melhor média
    this._alunos.forEach(aluno => {
      const mediaAtual = aluno.calcularMedia();
      if (mediaAtual > melhorMedia) {
        melhorMedia = mediaAtual;
        melhorAluno = aluno;
      }
    });

    if (melhorAluno) {
      console.log(`\n🏆 A melhor média é de ${melhorAluno.nome} com ${melhorMedia.toFixed(2)}`);
    } else {
      console.log("Não foi possível calcular a melhor média. Verifique se as notas foram lançadas.");
    }
  }

  // Getter para a lista de alunos (para o main.ts poder exibir a lista)
  public get alunos(): Aluno[] {
    return this._alunos;
  }
}