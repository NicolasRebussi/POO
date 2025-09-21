export class Aluno {
  private _nome: string;
  private _notas: number[] = [];
  
  constructor(nome: string) {
    this._nome = nome;
  }

  // Getter para o nome do aluno
  public get nome(): string {
    return this._nome;
  }
  
  // Método para adicionar uma nota validada
  public adicionarNota(nota: number): void {
    if (nota >= 0 && nota <= 100) {
      this._notas.push(nota);
    } else {
      console.log(`🚫 Erro: A nota "${nota}" é inválida. A nota deve ser entre 0 e 100.`);
    }
  }

  // Método para calcular e retornar a média do aluno
  public calcularMedia(): number {
    if (this._notas.length === 0) {
      return 0;
    }
    const soma = this._notas.reduce((total, nota) => total + nota, 0);
    return soma / this._notas.length;
  }

  // Método para exibir as notas do aluno
  public exibirNotas(): void {
    if (this._notas.length === 0) {
      console.log("Nenhuma nota foi lançada para este aluno.");
      return;
    }
    console.log(`Notas de ${this._nome}:`);
    this._notas.forEach((nota, index) => {
      console.log(`  Bimestre ${index + 1}: ${nota}`);
    });
  }
}