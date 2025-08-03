let gameSeq=[];
let userSeq=[];
let max=0;
let started=false;
let level= 0;
let h2=document.querySelector("h2"); // to modify the text when key is pressed
let btns=["red","green","orange","blue"]; // to access the button
let head4=document.createElement("h4");
let body=document.querySelector("body");
body.appendChild(head4);
let h4=document.querySelector("h4");

// when game starts: key is pressed, level up is called
document.addEventListener("keypress",function(){
    if(started==false)
    {
        console.log("game started");
        started=true;
        levelUp();
    }

})
// level up function increases the level and modifies h2 text and finds the random button to flash
 function levelUp(){
    level++;
    h2.innerText=` level ${level }`;
    userSeq=[];
    let randindex= Math.floor(Math.random()*3);
    let randcolor=btns[randindex];
    let randbtn= document.querySelector(`.${randcolor}`);
    gameSeq.push(randcolor);
    btnflash(randbtn);
 }
// btnflash , flashes the random button by adding flash class
 function btnflash(btn)
 {
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
 }
 function checkAns(index){
    if(userSeq[index]==gameSeq[index]){
        if(userSeq.length==gameSeq.length)
           {
             setTimeout(levelUp ,1000);
            }
        }
        else{
        h2.innerHTML=`Game over ! You score : <b>${level}</b> <br> Press any key to start again`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout( function(){
            document.querySelector("body").style.backgroundColor="white"; 
        }, 200);
        if(level>max)
            max=level;
        h4.innerHTML=` <b>HIGHEST SCORE <b> : ${max}`;
        reset();
         }
 }
 
 // now user pressing button
 function btnpress(){
    let btn= this;
    userflsh(btn);
    let usercolor= btn.getAttribute("id");
    userSeq.push(usercolor);
    checkAns(userSeq.length-1);
 }
 function userflsh(butn)
 {
    butn.classList.add("userflsh");
    setTimeout(function(){
        butn.classList.remove("userflsh");
    },250);
 }
 
 let buttons= document.querySelectorAll(".btn");
 for(let Btns of buttons)
 {
    Btns.addEventListener("click",btnpress);
 }
 function reset(){
    started=false;
    gameSeq=[];
    userSeq=[];
    level=0;
 }