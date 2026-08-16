var menuBtn = document.getElementById("menuBtn");
var navbar = document.getElementById("navbar");

var navLinks = document.querySelectorAll(".navbar a");

var sections = document.querySelectorAll("section[id]");

var toast = document.getElementById("toast");


// Mobile Menu

menuBtn.addEventListener("click", function() {

    navbar.classList.toggle("open");

});


// Close menu after clicking

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navbar.classList.remove("open");

    });

});


// Active navigation while scrolling

window.addEventListener("scroll", function() {

    var current = "";

    sections.forEach(function(section) {

        var top = section.offsetTop - 140;

        if (window.scrollY >= top) {

            current = section.getAttribute("id");

        }

    });


    navLinks.forEach(function(link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


// Small notification

function showMessage(message) {

    toast.textContent = message;

    toast.classList.add("show");


    setTimeout(function() {

        toast.classList.remove("show");

    }, 2800);

}