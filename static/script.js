let Quote=[

"I love you more than yesterday ❤️",
"You are my peace in this noisy world 💖",
"My heart beats only for you Shahu 💓",
"You are my forever happiness 💕",
"I feel lucky to have you 💫",
"Every moment with you is magic ✨",
"You make my life beautiful 🌹",
"I miss you every second ❤️",
"You are my dream girl 💖",
"Forever yours Shahu 💍"

]

function newQuote(){

let q=quotes[Math.floor(Math.random()*quotes.length)]

document.getElementById("quote").innerText=q

}

function saveQuote(){

let q=document.getElementById("quote").innerText

localStorage.setItem("savedQuote",q)

alert("Quote saved forever 💖")

}

function missYou(){

alert("I Miss You So Much Shahu ❤️")

}

function openLoveLetter(){

document.getElementById("letterPopup").style.display="block"

}

function closeLetter(){

document.getElementById("letterPopup").style.display="none"

}

/* PROPOSAL */

function openProposal(){

document.getElementById("proposalPopup").style.display="block"

}

function yesLove(){

alert("Yay ❤️ Forever Together 💍")

}

/* MOVING NO BUTTON */

function moveNo(){

let btn=document.getElementById("noBtn")

btn.style.position="absolute"

btn.style.left=Math.random()*300+"px"

btn.style.top=Math.random()*300+"px"

}

/* MUSIC */

function playMusic(){

document.getElementById("music").play()

}

function pauseMusic(){

document.getElementById("music").pause()

}

/* GALLERY */

function openGallery(){

let gallery=document.getElementById("gallery")

gallery.innerHTML=""

for(let i=1;i<=15;i++){

gallery.innerHTML+=`<img src="/static/photos/${i}.jpeg">`

}

}

/* LOVE TIMER */

function loveTimer(){

let start=new Date("June 5, 2022")

let now=new Date()

let diff=now-start

let days=Math.floor(diff/(1000*60*60*24))

document.getElementById("loveTimer").innerText="❤️ Together for "+days+" days ❤️"

}

setInterval(loveTimer,1000)

/* GOOD MORNING NIGHT */

let hour=new Date().getHours()

if(hour<12){

document.getElementById("timeMessage").innerText="🌞 Good Morning Shahu ❤️"

}

else{

document.getElementById("timeMessage").innerText="🌙 Good Night Shahu ❤️"

}

/* PHOTO SLIDESHOW */

let current=1

setInterval(function(){

current++

if(current>15){

current=1

}

document.getElementById("slide").src="/static/photos/"+current+".jpeg"

},3000)

/* HEART RAIN */

setInterval(function(){

let heart=document.createElement("div")

heart.className="heart"

heart.innerHTML="❤️"

heart.style.left=Math.random()*100+"vw"

document.body.appendChild(heart)

setTimeout(()=>{heart.remove()},5000)

},400)
// 1
function showLoveMessage(){
alert("You are the most special person in my life ❤️")
}

// 2
function hugMessage(){
alert("Sending you a big virtual hug 🤗")
}

// 3
function kissMessage(){
alert("A sweet kiss for you 😘")
}

// 4
function missYou(){
alert("I miss you so much 💔")
}

// 5
function goodMorning(){
alert("Good Morning my love ☀️❤️")
}

// 6
function goodNight(){
alert("Good Night sweetheart 🌙❤️")
}

// 7
function promiseLove(){
alert("I promise to love you forever 💍")
}

// 8
function foreverLove(){
alert("My love for you will never end 💖")
}

// 9
function heartBeat(){
alert("My heart beats only for you ❤️")
}

// 10
function smileMessage(){
alert("Your smile makes my day 😊")
}
// 1
function loveQuiz(){
alert("Quiz: Who loves you the most? Answer: Nihal ❤️")
}

// 2
function compliment(){
alert("You are the most beautiful person 💕")
}

// 3
function moodCheck(){
let mood = prompt("How is your mood today?")
alert("No matter what, I am always with you ❤️")
}

// 4
function secretMessage(){
alert("Secret: I fall in love with you every day 💗")
}

// 5
function randomHeart(){
alert("❤️ You are my heart")
}

// 6
function cuteLine(){
alert("You are my favorite notification 📱❤️")
}

// 7
function loveFact(){
alert("Fact: Love makes life beautiful 💖")
}

// 8
function specialNote(){
alert("You are my special person 🌹")
}

// 9
function surpriseLove(){
alert("Surprise! I love you more than yesterday 💘")
}

// 10
function dreamGirl(){
alert("You are the girl of my dreams 💭❤️")
}
// 1 Photo Gallery
function openGallery(){
document.getElementById("gallery").style.display="block";
}

// 2 Close Gallery
function closeGallery(){
document.getElementById("gallery").style.display="none";
}

// 3 Random Love Quote
function randomQuote(){
let quotes=[
"I love you more every day ❤️",
"You are my happiness 😊",
"My heart belongs to you 💖",
"You make my life beautiful 🌹",
"You are my forever 💍"
];
let q=quotes[Math.floor(Math.random()*quotes.length)];
alert(q);
}

// 4 Love Counter
let count=0;
function loveCounter(){
count++;
alert("Love clicks: "+count+" ❤️");
}

// 5 Change Background
function changeBackground(){
document.body.style.background="pink";
}

// 6 Reset Background
function resetBackground(){
document.body.style.background="white";
}

// 7 Show Time
function showTime(){
let t=new Date();
alert("Current time: "+t.toLocaleTimeString());
}

// 8 Heart Rain
function heartRain(){
alert("❤️❤️❤️ Hearts are falling for you ❤️❤️❤️");
}

// 9 Surprise Button
function surpriseButton(){
alert("Surprise! You are my favorite person 😍");
}

// 10 Special Message
function specialMessage(){
alert("No matter what happens, I will always love you ❤️");
}
// 1 Play Music
function playMusic(){
let song=document.getElementById("song");
song.play();
}

// 2 Pause Music
function pauseMusic(){
let song=document.getElementById("song");
song.pause();
}

// 3 Stop Music
function stopMusic(){
let song=document.getElementById("song");
song.pause();
song.currentTime=0;
}

// 4 Show Love Letter
function loveLetter(){
alert("My love ❤️\nYou are the most beautiful part of my life.\nI promise to always stay with you.");
}

// 5 Proposal Message
function proposal(){
alert("Will you stay with me forever? 💍❤️");
}

// 6 Miss You Message
function missYou(){
alert("I miss you every moment ❤️");
}

// 7 Open Fullscreen Photo
function openPhoto(num){
let img=document.getElementById("bigPhoto");
img.src=num+".jpeg";
document.getElementById("photoViewer").style.display="block";
}

// 8 Close Fullscreen Photo
function closePhoto(){
document.getElementById("photoViewer").style.display="none";
}

// 9 Sweet Notification
function sweetNotify(){
alert("You are my sweetest happiness 💖");
}

// 10 Good Night Message
function goodNight(){
alert("Good Night My Love 🌙❤️ Sweet Dreams");
}
// 1 Love Timer (5 June 2022 se)
function loveTimer(){
let start=new Date("June 5, 2022 00:00:00");
let now=new Date();

let diff=now-start;

let days=Math.floor(diff/(1000*60*60*24));

document.getElementById("loveTime").innerHTML=
"❤️ We are together for "+days+" days";
}

// auto run
setInterval(loveTimer,1000);

// 2 Random Love Quote
const quote=[
"You are my forever ❤️",
"My heart beats only for you 💖",
"You are my dream girl 🌹",
"Life is beautiful because of you",
"You are my happiness ❤️"
];

function randomQuote(){
let q=quotes[Math.floor(Math.random()*quotes.length)];
document.getElementById("quoteBox").innerHTML=q;
}


// 3 Surprise Message
function surprise(){
alert("Surprise ❤️ I love you more than yesterday");
}


// 4 Good Morning
function goodMorning(){
alert("Good Morning My Love ☀️❤️");
}


// 5 Hug Message
function hug(){
alert("Sending you a tight hug 🤗❤️");
}


// 6 Kiss Message
function kiss(){
alert("A sweet kiss for you 😘");
}


// 7 Romantic Popup
function romanticPopup(){
alert("You are the most special person in my life 💖");
}


// 8 Show Photo Slideshow
let slide=1;

function slideshow(){
slide++;

if(slide>15){
slide=1;
}

document.getElementById("slidePhoto").src=slide+".jpeg";
}

setInterval(slideshow,4000);


// 9 Open Memories
function openMemories(){
alert("Our memories are the best moments of my life ❤️");
}


// 10 Love Promise
function promise(){
alert("I promise to love you forever 💍❤️");
}
// 1 Hearts Rain Animation
function heartsRain(){
let heart=document.createElement("div");

heart.innerHTML="💖";
heart.style.position="fixed";
heart.style.left=Math.random()*100+"vw";
heart.style.top="-10px";
heart.style.fontSize="25px";

document.body.appendChild(heart);

setInterval(()=>{
heart.style.top=(heart.offsetTop+3)+"px";
},30);

setTimeout(()=>{
heart.remove();
},5000);
}

setInterval(heartsRain,400);


// 2 Love Message Popup
function loveMessage(){
alert("You are my life, my happiness, my everything ❤️");
}


// 3 Dark Theme Toggle
function darkTheme(){
document.body.style.background="black";
document.body.style.color="white";
}


// 4 Pink Theme Toggle
function pinkTheme(){
document.body.style.background="pink";
document.body.style.color="black";
}


// 5 Save Quote
function saveQuote(){
let q=document.getElementById("quoteBox").innerText;

localStorage.setItem("savedLoveQuote",q);

alert("Quote Saved ❤️");
}


// 6 Show Saved Quote
function showSavedQuote(){
let saved=localStorage.getItem("savedLoveQuote");

alert(saved);
}


// 7 Scroll Love Message
function scrollMessage(){
let msg="❤️ I LOVE YOU SHAHU ❤️ ";
let area=document.getElementById("scrollText");

area.innerHTML+=msg;
}


// 8 Night Romantic Message
function goodNight(){
alert("Good Night My Love 🌙 Sweet dreams ❤️");
}


// 9 Random Romantic Emoji
function randomEmoji(){
let emojis=["❤️","💖","💘","💝","💞"];

let e=emojis[Math.floor(Math.random()*emojis.length)];

alert("Sending Love "+e);
}


// 10 Secret Message
function secret(){
alert("Secret: I want to marry you someday 💍❤️");
}
// 1 Heartbeat Animation
function heartbeat() {
let heart = document.getElementById("heartBeat");
heart.style.transform = "scale(1.3)";

setTimeout(()=>{
heart.style.transform = "scale(1)";
},300);
}

setInterval(heartbeat,800);


// 2 Install Love App (PWA)
let deferredPrompt;

window.addEventListener('beforeinstallprompt',(e)=>{
e.preventDefault();
deferredPrompt = e;

document.getElementById("installBtn").style.display="block";
});

function installApp(){
if(deferredPrompt){
deferredPrompt.prompt();
}
}


// 3 Play Music
function playMusic(){
document.getElementById("bgMusic").play();
}


// 4 Pause Music
function pauseMusic(){
document.getElementById("bgMusic").pause();
}


// 5 Proposal Animation
function proposal(){
alert("💍 Will you marry me Shahu? ❤️");
}


// 6 Show Photo Gallery
function openGallery(){
document.getElementById("gallery").style.display="block";
}


// 7 Close Gallery
function closeGallery(){
document.getElementById("gallery").style.display="none";
}


// 8 Miss You Message
function missYou(){
alert("I miss you every second ❤️");
}


// 9 Romantic Alert
function romanticAlert(){
alert("You are the most beautiful part of my life 💖");
}


// 10 Surprise Love Message
function surprise(){
alert("Surprise! I LOVE YOU SHAHU ❤️");
}
// 1 Auto Photo Slideshow
let slideIndex = 0;

function startSlideshow(){
let slides = document.getElementsByClassName("slide");

for(let i=0;i<slides.length;i++){
slides[i].style.display="none";
}

slideIndex++;

if(slideIndex > slides.length){
slideIndex = 1;
}

slides[slideIndex-1].style.display="block";

setTimeout(startSlideshow,3000);
}

startSlideshow();


// 2 3D Hearts Rain
function createHeart(){

let heart = document.createElement("div");
heart.innerHTML="💖";
heart.style.position="fixed";
heart.style.left=Math.random()*100+"vw";
heart.style.top="-10px";
heart.style.fontSize="25px";
heart.style.animation="fall 5s linear";

document.body.appendChild(heart);

setTimeout(()=>{
heart.remove();
},5000);

}

setInterval(createHeart,400);


// 3 Love Letter Popup
function openLetter(){
document.getElementById("loveLetter").style.display="block";
}

function closeLetter(){
document.getElementById("loveLetter").style.display="none";
}


// 4 Random Love Quote
let Quotes=[
"I love you more everyday 💖",
"You are my forever ❤️",
"My heart belongs to you 💕",
"You are my happiness 💖",
"My world is you ❤️"
];

function randomQuote(){

let q = quotes[Math.floor(Math.random()*quotes.length)];

document.getElementById("quoteBox").innerText = q;

}

setInterval(randomQuote,5000);


// 5 Love Message Popup
function lovePopup(){
alert("Shahu you are my life ❤️");
}


// 6 Memory Button
function memory(){
alert("Every moment with you is my favorite memory 💖");
}


// 7 Hug Message
function hug(){
alert("Sending you a tight hug 🤗❤️");
}


// 8 Kiss Message
function kiss(){
alert("Sending you kisses 😘💖");
}


// 9 Good Morning Message
function goodMorning(){
alert("Good Morning my love 🌞❤️");
}


// 10 Good Night Message
function goodNight(){
alert("Good Night my queen 🌙💖");
}
// 1 Love Counter (Days Together)
function updateLoveCounter(){

let startDate = new Date("June 5, 2022");
let today = new Date();

let diff = today - startDate;

let days = Math.floor(diff / (1000*60*60*24));

document.getElementById("loveDays").innerText =
"❤️ Together for " + days + " days";

}

updateLoveCounter();


// 2 Music Player Control
let music = document.getElementById("bgMusic");

function playMusic(){
music.play();
}

function pauseMusic(){
music.pause();
}


// 3 Save Favorite Quote
function saveQuote(){

let quote = document.getElementById("quoteBox").innerText;

localStorage.setItem("favoriteQuote", quote);

alert("Quote saved forever 💖");

}


// 4 Show Saved Quote
function showSavedQuote(){

let saved = localStorage.getItem("favoriteQuote");

if(saved){
alert("Your saved quote:\n\n" + saved);
}else{
alert("No saved quote yet 💔");
}

}


// 5 Miss You Button
function missYou(){
alert("I miss you so much Shahu 💔❤️");
}


// 6 Proposal Popup
function proposal(){
alert("Shahu will you marry me? 💍❤️");
}


// 7 Surprise Message
function surprise(){
alert("You are the best thing that happened in my life 💖");
}


// 8 Romantic Compliment
function compliment(){
alert("You are the most beautiful girl in my world 💕");
}


// 9 Cute Message
function cuteMsg(){
alert("You are my cute little happiness 😍");
}


// 10 Forever Promise
function promise(){
alert("I promise to love you forever ❤️");
}
// 300 Love Quotes
const quotes = [

"I love you forever ❤️",
"You are my happiness 💖",
"My heart belongs to you 💕",
"You complete my life 💞",
"I miss you every second 💓"

]

// Auto quote change
function changeQuote(){

let random = Math.floor(Math.random()*quotes.length)

document.getElementById("quoteBox").innerText = quotes[random]

}

setInterval(changeQuote,5000)

changeQuote()


// Good Morning Night Message
function timeMessage(){

let hour = new Date().getHours()

let msg=""

if(hour<12){
msg="🌅 Good Morning My Love"
}
else if(hour<18){
msg="☀️ Good Afternoon My Love"
}
else{
msg="🌙 Good Night My Love"
}

document.getElementById("timeMessage").innerText = msg

}

timeMessage()


// Floating hearts
function heartsRain(){

let heart=document.createElement("div")

heart.innerHTML="💖"

heart.style.position="fixed"
heart.style.top="-10px"
heart.style.left=Math.random()*100+"vw"
heart.style.fontSize="24px"

document.body.appendChild(heart)

setTimeout(()=>{
heart.remove()
},4000)

}

setInterval(heartsRain,500)


// Love Notification
setTimeout(()=>{
alert("💖 Welcome to our Love App Shahu 💖")
},2000)