const alunos=[
    {id:1,nome:"ana"},
    {id:2,nome:"carlos"},
    {id:3,nome:"marcos"}
]
console.log(alunos);

//trabalha com objeto
const aluno=alunos.find(a=>a.id ===2);
console.log(alunos);

const indice=aluno.findIndex(a=>a.id ===2)
console.log(indice);

alunos.splice(indice,1)
console.log(alunos);