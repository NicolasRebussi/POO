### **`README.md` Funcionalidades**

Este arquivo deve ser colocado na pasta que contém os arquivos `aluno.ts`, `controle.ts` e `main.ts`. Ele foca no propósito e na arquitetura do código.

```markdown
# Sistema de Controle de Notas

Este é um sistema de linha de comando para gerenciar notas de múltiplos alunos, construído com TypeScript e conceitos de Programação Orientada a Objetos (POO).

### 🌟 Funcionalidades

O sistema oferece as seguintes opções no menu principal:

* **Adicionar Aluno:** Permite registrar novos alunos com seus respectivos nomes.
* **Lançar Notas:** Adiciona notas para um aluno específico. O sistema inclui validação para garantir que as notas estejam entre 0 e 100.
* **Visualizar Notas:** Exibe todas as notas de um aluno e calcula sua média, mostrando se ele foi aprovado ou reprovado.
* **Melhor Média:** Identifica e exibe a maior média entre todos os alunos registrados no sistema.

### 🧠 Estrutura do Código

O código é organizado em três arquivos principais, cada um com uma responsabilidade clara, seguindo o princípio de **encapsulamento** da POO:

* `aluno.ts`: Define a classe **`Aluno`**, que representa um único estudante. É responsável por armazenar o nome e as notas de um aluno e por calcular sua média de forma autônoma.
* `controle.ts`: Define a classe **`Controle`**, que atua como o "cérebro" do sistema. É responsável por gerenciar a lista de todos os alunos e por encontrar a melhor média da turma.
* `main.ts`: É o arquivo principal. Ele contém o loop do menu e a lógica de interação com o usuário. A partir dele, o sistema se comunica com as classes `Controle` e `Aluno` para executar as ações do menu.

// As IA's utilizadas para a melhoria foram gemini e deepseek, tendo uma grande diferença nos pedidos, deepseek adicionava mais detalhes e enfeites como os emojis, enquanto gemini mantinha a integridade do código, outras acabavam mudando muito o código raíz. Código raíz apenas com o requisito mínimo sem IA: 

/* controle.ts
export class Controle {

  constructor(

    private _nota1: number,
    private _nota2: number,
    private _nota3: number,
    private _nota4: number,
    private _media: number

  ) {}


  public get pnota(): number {

    return this._nota1;

  }

  public set pnota(pnota: number) {

    this._nota1 = pnota;

  }

  public get snota(): number {

    return this._nota2;

  }

  public set snota(snota: number) {

    this._nota2 = snota;

  }

  public get gnota(): number {

    return this._nota3;

  }

  public set gnota(gnota: number) {

    this._nota3 = gnota;

  }

  public get tnota(): number {

    return this._nota4;

  }

  public set tnota(tnota: number) {

    this._nota4 = tnota;

  }

  public get media(): number {

    return this._media;

  }

  public set media(media: number) {

    this._media = media;

  }


  avaliacao(pnota: number, snota: number, gnota: number, tnota: number): void {

    this.media = (pnota + snota + gnota + tnota) / 4;

    if (this.media >= 60) {

      console.log(`Aprovado com ${this.media} de média!`);

    } else {

      console.log(`Reprovado com ${this.media} de média. `);

    } 

  }

}
 
 main.ts
 import prompt from "prompt-sync";

import { Controle } from "./controle";

let control: Controle = new Controle(0, 0, 0);
let teclado = prompt();
let option: number = 0;

while (option !== 9) {

  console.log("=========Menu=========");
  console.log("1. Lançar Notas ");
  console.log("9. Sair");



  option = +teclado("Escolha uma opção: ");
  switch (option) {

    case 1:

      let pnota: number = +teclado("Digite a nota do primeiro Bimestre: ");
      let snota: number = +teclado("Digite a nota do segundo Bimestre: ");
      let gnota: number = +teclado("Digite a nota do terceiro Bimestre: ");
      let tnota: number = +teclado("Digite a nota do quarto Bimestre: ");

      control.avaliacao(pnota, snota, gnota, tnota);
  }
}
 */