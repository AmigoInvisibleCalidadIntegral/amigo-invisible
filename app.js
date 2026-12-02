const suspects = [

{
name:"Fabiola", 
photo:"fotos/foto1.jpeg"
},

{
name:"Cintia",
photo:"fotos/foto2.jpeg"
},

{
name:"Rodrigo",
photo:"fotos/foto3.jpeg"
},

{
name:"Martina",
photo:"fotos/foto4.jpeg"
},

{
name:"Agustina",
photo:"fotos/foto5.jpeg"
},

{
name:"Santiago",
photo:"fotos/foto6.jpeg"
},

{
name:"Mariana", 
photo:"fotos/foto7.jpeg"
},

{
name:"Tomas",
photo:"fotos/foto8.jpeg"
},

{
name:"Julian",
photo:"fotos/foto9.jpeg"
}

];

const rounds = [

{
question:"No muerde ni ladra, pero tiene dientes y la casa guarda. Quien soy? -1p-",
answer:"llave",
eliminate:"Cintia"
},

{
question:"Redonda y chiquita, tiene cara pero no cuerpo. Que es? -1p-",
answer:"moneda",
eliminate:"Mariana"
},

{
question:"Si lo tenes, queres compartirlo. Si lo compartis, ya no lo tenes. Que es? -1p-",
answer:"Secreto",
eliminate:"Julian"
},

{
question:"Tengo ciudades sin casas, rios sin agua, bosques sin arboles. Quien soy? -1p-",
answer:"mapa",
eliminate:"Rodrigo"
}

];

let currentRound = 0;

const suspectsDiv =
document.getElementById('suspects');

function normalize(text){

return text
.toLowerCase()
.normalize('NFD')
.replace(/[\u0300-\u036f]/g,'')
.trim();

}

function renderSuspects(){

suspectsDiv.innerHTML='';

suspects.forEach(person=>{

const card =
document.createElement('div');

card.className='card';

card.id=person.name;

card.innerHTML=`
<img src="${person.photo}">
<div class="card-name">${person.name}</div>
`;

suspectsDiv.appendChild(card);

});

}

function loadRound(){

if(currentRound >= rounds.length){

showFinalists();

return;

}

document.getElementById('question').innerText =
rounds[currentRound].question;

document.getElementById('progress').innerText =
`Pista ${currentRound+1} de 4`;

}

function eliminate(name){

const card =
document.getElementById(name);

card.classList.add('eliminated');

const stamp =
document.createElement('div');

stamp.className='stamp';

stamp.innerText='DESCARTADO';

card.appendChild(stamp);

}

function checkAnswer(){

const answer =
normalize(
document.getElementById('answer').value
);

const round =
rounds[currentRound];

if(answer === normalize(round.answer)){

eliminate(round.eliminate);

currentRound++;

document.getElementById('answer').value='';

loadRound();

}else{

document.getElementById('feedback').innerText =
'❌ Incorrecto';

setTimeout(()=>{

document.getElementById('feedback').innerText='';

},1500);

}

}

function showFinalists(){

document.querySelector('.panel')
.classList.add('hidden');

document.getElementById('finished')
.classList.remove('hidden');

const finalists =
suspects.filter(p=>{

return !rounds.some(
r=>r.eliminate===p.name
);

});

const container =
document.getElementById('finalists');

finalists.forEach(person=>{

const card =
document.createElement('div');

card.className='card';

card.innerHTML=`
<img src="${person.photo}">
<div class="card-name">
${person.name}
</div>
`;

container.appendChild(card);

});

}

document
.getElementById('checkBtn')
.addEventListener('click',checkAnswer);

renderSuspects();
loadRound();
