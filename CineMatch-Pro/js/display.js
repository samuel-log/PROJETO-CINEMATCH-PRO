const lista =
document.getElementById("listaFilmes");


const estatisticas =
document.getElementById("estatisticas");



const filmes =
JSON.parse(localStorage.getItem("filmes")) || [];



let totalMinutos =
filmes.reduce(
(total, filme)=>
total + filme.minutos,
0
);



estatisticas.innerHTML =
`
<h3>
Tempo total assistido:
${totalMinutos} minutos
</h3>
`;



filmes.forEach(filme=>{


const card =
document.createElement("article");


card.className="card";


card.innerHTML=

`
<img 
src="${filme.capa}"
alt="Capa do filme ${filme.titulo}">


<h3>
${filme.titulo}
</h3>


<p>
Ano: ${filme.ano}
</p>


<p>
${filme.minutos} minutos
</p>


<iframe
src="${filme.trailer}"
allowfullscreen>
</iframe>

`;



lista.appendChild(card);


});