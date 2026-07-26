// NAVBAR SCROLL EFFECT
const navbar = document.querySelector(".navbar");

if (navbar) {
    window.addEventListener("scroll", () => {
        navbar.classList.toggle("scrolled", window.scrollY > 50);
    });
}


// BACK TO TOP BUTTON
const backToTop = document.querySelector(".back-to-top");

if (backToTop) {

    window.addEventListener("scroll", () => {
        backToTop.classList.toggle("show", window.scrollY > 300);
    });

    backToTop.addEventListener("click", (e) => {
        e.preventDefault();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

}


// ACTIVE NAVIGATION
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

if (sections.length && navLinks.length) {

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

    });

}


// PRELOADER
window.addEventListener("load", () => {

    const preloader = document.getElementById("preloader");

    if (preloader) {

        preloader.style.opacity = "0";

        setTimeout(() => {
            preloader.style.display = "none";
        }, 700);

    }

});

// CURSOR GLOW
const glow = document.querySelector(".cursor-glow");

if (glow) {

    document.addEventListener("mousemove", (e) => {

        glow.style.left = e.clientX + "px";
        glow.style.top = e.clientY + "px";

    });

}


// COPYRIGHT YEAR
const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}


// CLOSE MOBILE MENU AFTER CLICKING A LINK
const navbarCollapse = document.getElementById("navbarNav");
const mobileLinks = document.querySelectorAll("#navbarNav .nav-link");

mobileLinks.forEach(link => {

    link.addEventListener("click", () => {

        if (window.innerWidth < 992) {

            const bsCollapse =
                bootstrap.Collapse.getInstance(navbarCollapse);

            if (bsCollapse) {
                bsCollapse.hide();
            }

        }

    });

});

// THEME TOGGLE

const themeToggle = document.getElementById("themeToggle");

if(themeToggle){

    const icon = themeToggle.querySelector("i");

    if(localStorage.getItem("theme") === "light"){

        document.body.classList.add("light-mode");

        icon.classList.remove("bi-moon-fill");
        icon.classList.add("bi-sun-fill");

    }

    themeToggle.addEventListener("click", ()=>{

        document.body.classList.toggle("light-mode");

        if(document.body.classList.contains("light-mode")){

            localStorage.setItem("theme","light");

            icon.classList.remove("bi-moon-fill");
            icon.classList.add("bi-sun-fill");

        }else{

            localStorage.setItem("theme","dark");

            icon.classList.remove("bi-sun-fill");
            icon.classList.add("bi-moon-fill");

        }

    });

}

// VERIFY EMAIL
const form = document.getElementById("contact-form");

const submitBtn = document.getElementById("submitBtn");

const loader = document.getElementById("loader");

const btnText = document.getElementById("btnText");

const statusMessage = document.getElementById("statusMessage");

form.addEventListener("submit", async function(e){

e.preventDefault();

loader.classList.remove("d-none");

btnText.textContent="Sending...";

submitBtn.disabled=true;

const formData = new FormData(form);

try{

const response = await fetch(form.action,{

method:"POST",

body:formData,

headers:{

Accept:"application/json"

}

});

if(response.ok){

statusMessage.innerHTML="✅ Message sent successfully!";

statusMessage.className="success";

form.reset();

}else{

statusMessage.innerHTML="❌ Failed to send message.";

statusMessage.className="error";

}

}catch(error){

statusMessage.innerHTML="❌ Something went wrong.";

statusMessage.className="error";

}

loader.classList.add("d-none");

btnText.textContent="Send Message";

submitBtn.disabled=false;

});

