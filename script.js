let hour=document.querySelector('.hour-hand');
let minute=document.querySelector('.minute-hand');
let second=document.querySelector('.second-hand');

function setTime(){
    let time=new Date();
    let h=time.getHours();
    let m=time.getMinutes();
    let s=time.getSeconds();

    hour.style.transform=`rotate(${h*30+(m/60)*30}deg)`;
    minute.style.transform=`rotate(${m*6+(s/60)*6}deg)`;
    second.style.transform=`rotate(${s*6}deg)`;
    requestAnimationFrame(setTime);
}

setTime();