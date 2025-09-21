import prompt from "prompt-sync";
import { Controle } from "./controle";

let controle = new Controle();
let teclado = prompt();
let option: number = 0;

while (option !== 9) {
  console.log("\n========= 📰 Menu do Sistema de Notas 📰 =========");
  console.log("1.🎓 Adicionar Novo Aluno ");
  console.log("2.📝 Lançar Notas para um Aluno ");
  console.log("3.📋 Visualizar Notas de um Aluno ");
  console.log("4.📊 Exibir a Melhor Média da Turma ");
  console.log("5.🚪 Sair ");
  console.log("==============================================\n");

  option = +teclado("Escolha uma opção: ");

  switch (option) {
    case 1:
      const nomeNovoAluno = teclado("Digite o nome do novo aluno: ");
      controle.adicionarAluno(nomeNovoAluno);
      break;

    case 2:
      if (controle.alunos.length === 0) {
        console.log("🚫 Não há alunos registrados. Adicione um aluno primeiro.");
        break;
      }
      
      const nomeAlunoNota = teclado("Digite o nome do aluno para lançar notas: ");
      const alunoParaNota = controle.buscarAluno(nomeAlunoNota);

      if (alunoParaNota) {
        const numBimestres = +teclado("Quantas notas você quer lançar? ");
        for (let i = 0; i < numBimestres; i++) {
          const notaInput = +teclado(`Digite a nota do Bimestre ${i + 1}: `);
          alunoParaNota.adicionarNota(notaInput);
        }
        console.log(`✅ Notas lançadas para ${alunoParaNota.nome}.`);
      } else {
        console.log("🚫 Aluno não encontrado. Tente novamente.");
      }
      break;

    case 3:
      if (controle.alunos.length === 0) {
        console.log("🚫 Não há alunos registrados. Adicione um aluno primeiro.");
        break;
      }
      
      const nomeAlunoExibir = teclado("Digite o nome do aluno para visualizar as notas: ");
      const alunoParaExibir = controle.buscarAluno(nomeAlunoExibir);
      
      if (alunoParaExibir) {
        alunoParaExibir.exibirNotas();
        const media = alunoParaExibir.calcularMedia();
        if (media > 0) {
          console.log(`\nMédia final de ${alunoParaExibir.nome}: ${media.toFixed(2)}`);
          if (media >= 60) {
            console.log(`Situação: Aprovado 🎉`);
          } else {
            console.log(`Situação: Reprovado 😔`);
          }
        }
      } else {
        console.log("🚫 Aluno não encontrado. Tente novamente.");
      }
      break;
    
    case 4:
      controle.exibirMelhorMedia();
      break;

    case 9:
      console.log("Saindo do sistema. Até mais! 👋");
      break;

    default:
      console.log("🚫 Opção inválida. Por favor, escolha uma opção do menu.");
      break;
  }
}