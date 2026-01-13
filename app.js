//Stopwatch

let hourSpan = document.querySelector(".hour")
let minuteSpan = document.querySelector(".minute")
let secondSpan = document.querySelector(".second")
let startBtn = document.querySelector(".start")
let stopBtn = document.querySelector(".stop")
let resetBtn = document.querySelector(".reset")



let second = 0;
let minute = 0;
let hour = 0;
let startInterval

startBtn.addEventListener("click", function(){
    
    startInterval =  setInterval(function(){
        second +=1;
      
        if(second < 10){
            secondSpan.innerHTML ="0" + second;
        }else {
            secondSpan.innerHTML =second;
        }

        if(second === 60 ){
            second = 0;
            minute +=1;
            if(minute < 10){
                minuteSpan.innerHTML = "0" + minute;
            }else{
                minuteSpan.innerHTML = minute;  
            }
        }

        if(minute === 60 ){
            minute = 0;
            hour+= 1;
            
            if(hour < 10 ){
                hourSpan.innerHTML = "0" + hour;
               
            }else{
                hourSpan.innerHTML = hour;
               
            }

        }
       
    },10)

});


stopBtn.addEventListener("click", function(){
    clearInterval(startInterval);
});


resetBtn.addEventListener("click", function(){
second = 0;
minute = 0;
hour = 0;

    secondSpan.innerHTML = "00";
    minuteSpan.innerHTML = "00";
    hourSpan.innerHTML = "00";
    clearInterval(startInterval);
    startInterval = null;
})





//setInterval
//Switch

