const alunosModel = require("./models/alunoModel")

// adicionar alunos
alunosModel.adicionar("marcos", 30)
alunosModel.adicionar("ana", 22)

console.log("Lista inicial:")
console.log(alunosModel.listar())

// atualizar aluno
console.log("\nAtualizando aluno...")
alunosModel.atualizar(1, "Marcos Silva", 31)

console.log("Após atualização:")
console.log(alunosModel.listar())

// deletar aluno
console.log("\nDeletando aluno...")
alunosModel.deletar(2)

console.log("Após deleção:")
console.log(alunosModel.listar())