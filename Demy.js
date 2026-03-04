
const filmes = ["Rocky 4", "Footloose: Ritmo Louco", "Rambo: Programado para Matar", "Curtindo a Vida Adoidado", "O Grande Dragão Branco", "E.T. O Extraterrestre", "Os Caça-Fantasma", "Natal Sangrento"]
const valores = [    36   ,    55  ,      86    ,    84    ,   48      ,   99    ,  95   ,  22 ]
console.log("QUALIDADE DOS FILMES")
function mostrarProdutos(){
    informacao = 0
    while(informacao < filmes.length){
        console.log(filmes[informacao ]  + " - " + valores[informacao ] + "% ")
        informacao++
    }
} 
console.log("-------------")
mostrarProdutos()

function adicionarFilme(nome, valor){
    filmes.push(nome)
    valores.push(valor)
}
console.log("-------------")
adicionarFilme("Corra que a Polícia Vem Aí!", 88)
mostrarProdutos()

function removeFilme(indice){
    filmes.splice(indice, 1)
    valores.splice(indice, 1)
}
console.log("-------------")
removeFilme(2)
mostrarProdutos()