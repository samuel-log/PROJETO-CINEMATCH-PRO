class Filme{

constructor(titulo, ano, capa, trailer, minutos){

this.titulo=titulo;

this.ano=ano;

this.capa=capa;

this.trailer=trailer;

this.minutos=minutos;

}

}



const formulario =
document.getElementById("formFilme");



formulario.addEventListener(
"submit",
function(event){


event.preventDefault();



const filme = new Filme(

titulo.value,

ano.value,

capa.value,

trailer.value,

Number(minutos.value)

);



let filmes =
JSON.parse(localStorage.getItem("filmes")) || [];



filmes.push(filme);



localStorage.setItem(
"filmes",
JSON.stringify(filmes)
);



alert("Filme cadastrado!");



formulario.reset();


}

);