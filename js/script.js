/* ===========================
        NexDoor JavaScript
=========================== */



// ===========================
// Dynamic Footer Year
// ===========================


const year = document.getElementById("year");


if(year){

    year.textContent = new Date().getFullYear();

}






// ===========================
// Loader Control
// ===========================


window.addEventListener("load",()=>{


    const loader = document.querySelector(".loader");


    if(loader){

        setTimeout(()=>{

            loader.style.display="none";

        },2000);

    }


});







// ===========================
// Mobile Menu
// ===========================


const menuBtn = document.querySelector(".menu-btn");

const navLinks = document.querySelector(".nav-links");



if(menuBtn){


menuBtn.addEventListener("click",()=>{


    navLinks.classList.toggle("active");


});


}








// ===========================
// Password Show / Hide
// ===========================


const showPassword = document.getElementById("showPassword");

const passwordInput = document.getElementById("password");



if(showPassword && passwordInput){



showPassword.addEventListener("click",()=>{


    if(passwordInput.type==="password"){


        passwordInput.type="text";

        showPassword.innerHTML="🙈";


    }

    else{


        passwordInput.type="password";

        showPassword.innerHTML="👁";


    }


});


}








// ===========================
// Signup Form Validation
// ===========================


const signupForm = document.getElementById("signupForm");



if(signupForm){



signupForm.addEventListener("submit",(event)=>{


event.preventDefault();



const name =
document.getElementById("name").value;


const email =
document.getElementById("email").value;



const phone =
document.getElementById("phone").value;




if(name.length < 3){


alert("Please enter a valid name");


return;


}





if(phone.length < 10){


alert("Please enter a valid phone number");


return;


}





alert(

"🎉 Welcome to NexDoor " 
+ name +
"! Your account has been created."

);



signupForm.reset();



});



}








// ===========================
// Search Form
// ===========================


const searchForm = document.querySelector(".search-box form");



if(searchForm){



searchForm.addEventListener("submit",(e)=>{


e.preventDefault();


alert(

"🔍 Searching available properties for you..."

);



});



}








// ===========================
// Contact Form
// ===========================


const contactForm =
document.querySelector(".contact-form");



if(contactForm){



contactForm.addEventListener("submit",(e)=>{


e.preventDefault();



alert(

"Thank you for contacting NexDoor. Our team will contact you soon."

);



contactForm.reset();



});



}








// ===========================
// Back To Top Button
// ===========================


const topBtn =
document.getElementById("topBtn");




window.addEventListener("scroll",()=>{


if(topBtn){



if(window.scrollY > 300){


topBtn.style.display="block";


}

else{


topBtn.style.display="none";


}



}



});







if(topBtn){


topBtn.addEventListener("click",()=>{


window.scrollTo({

top:0,

behavior:"smooth"

});


});


}








// ===========================
// Scroll Reveal Animation
// ===========================



const revealElements =
document.querySelectorAll(
".property-card, .service-card, .testimonial-card, .stat-box"
);



window.addEventListener("scroll",()=>{


revealElements.forEach((element)=>{


const position =
element.getBoundingClientRect().top;



if(position < window.innerHeight - 100){


element.style.opacity="1";

element.style.transform="translateY(0)";


}



});


});





// Initial Animation State


revealElements.forEach((element)=>{


element.style.opacity="0";

element.style.transform="translateY(50px)";

element.style.transition="0.8s";


});