// Basicamente eu preciso pegar um elevador e fazer com que sempre que o elevador seja chamado, ele vá sempre passar pelo andar mais próximo dele
// de acordo com a direção, ou seja, se ele tiver subindo, ele tem que pegar todos os mais próximos acima dele, pra depois pegar os de baixo, entendeu????
let andares = [];
const passarAndares =(andarAtual, direcao, andaresChamados) =>{
    const up = andaresChamados.filter(an => an > andarAtual)
    .sort((a,b) => a - b)
    const down = andaresChamados.filter(an => an < andarAtual)
    .sort((a,b) => b - a)
    
    if (direcao === "up"){
        up.forEach(andar => console.log(andar))
        down.forEach(andar => console.log(andar))
    } else if (direcao === "down"){
        down.forEach(andar => console.log(andar))
        up.forEach(andar => console.log(andar))
    }
}
andares.push(1,5,4,9,7)
passarAndares(2, "up", andares)