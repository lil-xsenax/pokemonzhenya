// ======================================
// ЗАСТАВКА → ВОПРОС
// ======================================


setTimeout(() => {


    const intro = document.querySelector(".intro");
    const question = document.querySelector(".question");


    if(intro && question){


        intro.classList.remove("active");

        question.classList.add("active");


    }


},4000);






// ======================================
// КНОПКА "НЕТ" УБЕГАЕТ
// ======================================


const noButton = document.querySelector(".no");


if(noButton){


noButton.addEventListener("mouseover",()=>{


    let x = Math.random()*250-125;

    let y = Math.random()*150-75;



    noButton.style.transform =
    `translate(${x}px, ${y}px)`;


});


}







// ======================================
// КНОПКА "ДА"
// ======================================


const yesButton = document.querySelector(".yes");



if(yesButton){


yesButton.addEventListener("click",()=>{



    for(let i=0;i<100;i++){

        setTimeout(() => {

            createHeart();

        }, i * 35);

    }




    setTimeout(()=>{


        document.querySelector(".question")
        .classList.remove("active");



        document.querySelector(".choice")
        .classList.add("active");



    },1000);



});


}






// ======================================
// ЛЕТЯЩИЕ СЕРДЕЧКИ
// ======================================


function createHeart(){


    let heart = document.createElement("div");


    heart.innerHTML="❤️";


    heart.style.position="absolute";


    heart.style.left =
    Math.random()*100+"%";


    heart.style.bottom="0";


    heart.style.fontSize =
    20 + Math.random()*25 + "px";


    heart.style.animation =
    "fly 3s linear";


    heart.style.zIndex="999";



    document.body.appendChild(heart);




    setTimeout(()=>{


        heart.remove();


    },3000);



}








// ======================================
// ВЫБОР АКТИВНОСТИ
// ======================================


const activityCards =
document.querySelectorAll(".date-card");



const continueButton =
document.querySelector(".continue");



let activitySelected = false;




activityCards.forEach(card=>{


    card.addEventListener("click",()=>{


        activityCards.forEach(item=>{


            item.classList.remove("selected");


        });



        card.classList.add("selected");



        activitySelected = true;



        if(continueButton){


            continueButton.classList.add("active");


        }



    });


});






// ======================================
// ПЕРЕХОД К КАЛЕНДАРЮ
// ======================================


if(continueButton){


continueButton.addEventListener("click",()=>{


    if(activitySelected){



        document.querySelector(".choice")
        .classList.remove("active");



        document.querySelector(".calendar")
        .classList.add("active");



        createCalendar();


    }



});


}









// ======================================
// КАЛЕНДАРЬ
// ======================================


document.addEventListener("DOMContentLoaded",()=>{


const calendarDays =
document.querySelector(".calendar-days");


const monthTitle =
document.querySelector(".month-title");


const prevButton =
document.querySelector(".prev");


const nextButton =
document.querySelector(".next");



let currentDate =
new Date(2026,6,1);




function createCalendar(){



    if(!calendarDays) return;



    calendarDays.innerHTML="";



    let year =
    currentDate.getFullYear();



    let month =
    currentDate.getMonth();




    monthTitle.innerHTML =
    currentDate.toLocaleString(
        "ru-RU",
        {
            month:"long",
            year:"numeric"
        }
    );




    let firstDay =
    new Date(year,month,1).getDay();



    if(firstDay===0){

        firstDay=7;

    }





    for(let i=1;i<firstDay;i++){


        let empty =
        document.createElement("div");


        calendarDays.appendChild(empty);


    }







    let amountDays =
    new Date(year,month+1,0).getDate();





    for(let i=1;i<=amountDays;i++){



        let day =
        document.createElement("button");



        day.className="calendar-day";


        day.innerHTML=i;




        day.addEventListener("click",()=>{



            document
            .querySelectorAll(".calendar-day")
            .forEach(item=>{


                item.classList.remove("selected");


            });




            day.classList.add("selected");



            dateSelected = true;



            checkCalendar();



        });





        calendarDays.appendChild(day);



    }



}






if(prevButton){


prevButton.addEventListener("click",()=>{


    currentDate.setMonth(
        currentDate.getMonth()-1
    );


    createCalendar();


});


}






if(nextButton){


nextButton.addEventListener("click",()=>{


    currentDate.setMonth(
        currentDate.getMonth()+1
    );


    createCalendar();


});


}








// ======================================
// ДАТА + ВРЕМЯ (ИСПРАВЛЕНО)
// ======================================


let dateSelected = false;
let timeSelected = false;


const timePicker = document.querySelector(".time-picker");

const calendarButton = document.querySelector(".calendar-next");




function checkCalendar(){

    if(dateSelected && timeSelected){

        calendarButton.classList.add("active");
        calendarButton.disabled = false;

    }

}





// выбор даты

document.addEventListener("click", function(e){


    if(e.target.classList.contains("calendar-day")){


        document
        .querySelectorAll(".calendar-day")
        .forEach(day=>{

            day.classList.remove("selected");

        });



        e.target.classList.add("selected");


        dateSelected = true;


        checkCalendar();


    }


});





// выбор времени

if(timePicker){

    timePicker.addEventListener("input",()=>{

        if(timePicker.value !== ""){

            timeSelected = true;

        }

        checkCalendar();

    });

}






// переход дальше

if(calendarButton){


calendarButton.addEventListener("click",()=>{


    if(dateSelected && timeSelected){



        document.querySelector(".calendar")
        .classList.remove("active");



        document.querySelector(".thanks")
        .classList.add("active");



    }


});


}
// ======================================
// ПЕРЕХОД К ПОСЛЕДНЕМУ ВОПРОСУ
// ======================================


const nextQuestion =
document.querySelector(".next-question");



if(nextQuestion){


nextQuestion.addEventListener("click",()=>{


    document.querySelector(".thanks")
    .classList.remove("active");



    document.querySelector(".final-question")
    .classList.add("active");



});


}
// ======================================
// ПОСЛЕДНИЙ ВОПРОС
// ======================================


const loveNo = document.querySelector(".love-no");


if(loveNo){

loveNo.addEventListener("mouseover",()=>{

    let x = Math.random()*250-125;
    let y = Math.random()*150-75;

    loveNo.style.transform =
    `translate(${x}px,${y}px)`;

});

}




const loveYes = document.querySelector(".love-yes");

const loveMessage = document.querySelector(".love-message");


if(loveYes){


loveYes.addEventListener("click",()=>{


    // прячем кнопки
    document.querySelector(".final-question .buttons").style.display="none";


    // показываем сообщение
    if(loveMessage){

        loveMessage.classList.add("show");

    }



    // сердечки
    for(let i=0;i<40;i++){

        setTimeout(()=>{

            createHeart();

        }, i*40);

    }




    // переход к письму
    setTimeout(()=>{


        document.querySelector(".final-question")
        .classList.remove("active");


        document.querySelector(".final")
        .classList.add("active");


    },2500);



});


}







// ======================================
// ОТКРЫТИЕ ПИСЬМА
// ======================================


const envelope = document.querySelector(".envelope");

const letter = document.querySelector(".letter");

const psText = document.querySelector(".ps-text");



if(envelope && letter){


envelope.addEventListener("click",()=>{


    letter.classList.add("open");


    envelope.style.transform="scale(.9)";


    envelope.style.opacity=".8";



    if(psText){


        setTimeout(()=>{


            psText.classList.add("show");


        },1800);


    }


});


}








// ======================================
// ПАДАЮЩИЕ СЕРДЕЧКИ
// ======================================


function createBackgroundHeart(){


    const heart=document.createElement("div");


    heart.className="bg-heart";


    heart.innerHTML="🤍";


    heart.style.left=Math.random()*100+"%";


    heart.style.fontSize=
    (12+Math.random()*18)+"px";


    heart.style.animationDuration=
    (6+Math.random()*6)+"s";



    document.body.appendChild(heart);



    setTimeout(()=>{


        heart.remove();


    },12000);



}



setInterval(createBackgroundHeart,500);
});