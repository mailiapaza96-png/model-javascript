let alunos=[]

function listar(){
    return alunos
}
function adicionar(nome,idade){
    const novoAluno={
        id:alunos.length+1,
        nome,
        idade
    }
    alunos.push(novoAluno)
}
module.exports={listar,adicionar}