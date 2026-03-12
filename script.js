let context;

const contexts = [

{
name:"Valentine",
text:"konteks valentine, biasanya org netflix n chill nntn ap y",
correct:{
genre:"Romance",
mc:"Rangga Wisesa",
setting:"Auditorium VC",
conflict:"Prof Doktor Rangga wisesa ngasih nilai 100 ke kelompok mosaic",
ending:"Happy Ending"
}
},

{
name:"Halloween",
text:"konteksnyy halloween, film kek gmn siw yg bakal naik",
correct:{
genre:"Horror",
mc:"Heri Rektor",
setting:"Gedung Rektorat",
conflict:"Rektor UI Heri ngasih tunjangan 1 milyar ke develop web mosaic gmomi promed25",
ending:"Never Ending Saga"
}
},

{
name:"Dinda",
text:"konteksny ramadhan, apacoba film yg bakal rame",
correct:{
genre:"Coming of Age",
mc:"Dinda Nurul",
setting:"Kantin Vokasi",
conflict:"Dinda cakung mokel",
ending:"Sad Ending"
}
}

];

function showPage(id){

document.querySelectorAll(".page").forEach(p=>{
p.classList.remove("active")
})

document.getElementById(id).classList.add("active")

}

function startGame(){

context = contexts[Math.floor(Math.random()*contexts.length)]

document.getElementById("contextText").innerText = context.text

showPage("page-context")

}

function goBuilder(){
showPage("page-builder")
}

function showRecap(){

let genre = document.getElementById("genre").value
let mc = document.getElementById("mc").value
let setting = document.getElementById("setting").value
let conflict = document.getElementById("conflict").value
let ending = document.getElementById("ending").value

document.getElementById("result-genre").innerText = genre
document.getElementById("result-mc").innerText = mc
document.getElementById("result-setting").innerText = setting
document.getElementById("result-conflict").innerText = conflict
document.getElementById("result-ending").innerText = ending

showPage("page-recap")

}

function calculate(){

let score = 0

let genre = document.getElementById("genre").value
let mc = document.getElementById("mc").value
let setting = document.getElementById("setting").value
let conflict = document.getElementById("conflict").value
let ending = document.getElementById("ending").value

if(genre === context.correct.genre) score++
if(mc === context.correct.mc) score++
if(setting === context.correct.setting) score++
if(conflict === context.correct.conflict) score++
if(ending === context.correct.ending) score++

let stars = "⭐".repeat(score)

document.getElementById("stars").innerText = stars

if(score === 5){
document.getElementById("resultText").innerText = "JAGO BAT!!!!"
}
else if(score === 4){
document.getElementById("resultText").innerText = "HAMPIR!"
}
else if(score >=2){
document.getElementById("resultText").innerText = "KURENG..."
}
else{
document.getElementById("resultText").innerText = "CUPU."
}

showPage("page-rating")

}

function checkPlatform(){

let checked = document.querySelectorAll('#page-quiz input[type="checkbox"]:checked')
let count = checked.length

let result = ""

if(count === 0){
result = "boong y masa ga pernah make streaming platform aneh"
}
else if(count === 1){
result = "si setia sama satu platform streaming tuh"
}
else if(count === 2){
result = "bgus tp kurang explore!"
}
else if(count === 3){
result = "explorer berbagai platform streaming, lnjutkan"
}
else if(count === 4){
result = "mainnya udh jauh tp blm expert"
}
else{
result = "expert! km pake semua platform yg ada di pilihan"
}

document.getElementById("quizResult").innerText = result

showPage("page-quiz-result")

}

function restart(){
location.reload()
}