let homeScore= document.getElementById("home-score")
let guestScore= document.getElementById("guest-score")

let homeCount= 0
let guestCount=0
function homeIncrementByOne(){
    homeCount++
    homeScore.textContent=homeCount

}
function homeIncrementByTwo(){
    homeCount+=2
    homeScore.textContent=homeCount
}
function homeIncrementByThree(){
    homeCount+=3
    homeScore.textContent=homeCount
}
function guestIncrementByOne(){
    guestCount++
    guestScore.textContent=guestCount
}
function guestIncrementByTwo(){
    guestCount+=2
    guestScore.textContent=guestCount
}
function guestIncrementByThree(){
    guestCount+=3
    guestScore.textContent=guestCount
}
function newGame(){
    homeScore.textContent=0
    homeCount=0
    guestScore.textContent=0
    guestCount=0
}