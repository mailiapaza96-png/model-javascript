let alunos = []
let proximoId = 1

function listar() {
    return alunos
}

function adicionar(nome, idade) {
    const novoAluno = {
        id: proximoId++,
        nome,
        idade
    }
    alunos.push(novoAluno)
}

//  atualizar
function atualizar(id, nome, idade) {
    const aluno = alunos.find(a => a.id === id)

    if (aluno) {
        aluno.nome = nome
        aluno.idade = idade
        return aluno
    }

    return null
}

//  deletar
function deletar(id) {
    const indice = alunos.findIndex(a => a.id === id)

    if (indice !== -1) {
        alunos.splice(indice, 1)
        return true
    }

    return false
}

module.exports = {
    listar,
    adicionar,
    atualizar,
    deletar
}