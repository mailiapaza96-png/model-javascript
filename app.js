const alunosModel=require("./models/alunoModel")


alunosModel.adicionar("marcos",30)
alunosModel.adicionar("ana",22)

console.log("alunos")
console.log(alunosModel.listar())