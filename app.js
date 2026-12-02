const suspects = [

{
name:"Ana",
photo:"fotos/foto1.jpeg"
},

{
name:"Carlos",
photo:"fotos/foto2.jpeg"
},

{
name:"Lucía",
photo:"fotos/foto3.jpeg"
},

{
name:"Martín",
photo:"fotos/foto4.jpeg"
},

{
name:"Julia",
photo:"fotos/foto5.jpeg"
},

{
name:"Diego",
photo:"fotos/foto6.jpeg"
},

{
name:"Paula", 
photo:"fotos/foto7.jpeg"
},

{
name:"Mario",
photo:"fotos/foto8.jpeg"
},

{
name:"Sofía",
photo:"fotos/foto9.jpeg"
}

];

const rounds = [

{
question:"Cuanto más seca, más moja",
answer:"toalla",
eliminate:"Carlos"
},

{
question:"Tengo ciudades pero no casas, agua pero no peces",
answer:"mapa",
eliminate:"Julia"
},

{
question:"Oro parece, plata no es",
answer:"platano",
eliminate:"Paula"
},

{
question:"Blanca por dentro, verde por fuera",
answer:"pera",
eliminate:"Mario"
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
