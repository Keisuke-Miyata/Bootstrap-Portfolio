/*!
    * Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-agency/blob/master/LICENSE)
    */
(function ($) {
    "use strict"; // Start of use strict

    // Smooth scrolling using jQuery easing
    $('a.js-scroll-trigger[href*="#"]:not([href="#"])').click(function () {
        if (
            location.pathname.replace(/^\//, "") ==
            this.pathname.replace(/^\//, "") &&
            location.hostname == this.hostname
        ) {
            var target = $(this.hash);
            target = target.length
                ? target
                : $("[name=" + this.hash.slice(1) + "]");
            if (target.length) {
                $("html, body").animate(
                    {
                        scrollTop: target.offset().top - 72,
                    },
                    1000,
                    "easeInOutExpo"
                );
                return false;
            }
        }
    });

    // Closes responsive menu when a scroll trigger link is clicked
    $(".js-scroll-trigger").click(function () {
        $(".navbar-collapse").collapse("hide");
    });

    // Activate scrollspy to add active class to navbar items on scroll
    $("body").scrollspy({
        target: "#mainNav",
        offset: 74,
    });

    // Collapse Navbar
    var navbarCollapse = function () {
        if ($("#mainNav").offset().top > 100) {
            $("#mainNav").addClass("navbar-shrink");
        } else {
            $("#mainNav").removeClass("navbar-shrink");
        }
    };
    // Collapse now if page is not at top
    navbarCollapse();
    // Collapse the navbar when page is scrolled
    $(window).scroll(navbarCollapse);
})(jQuery); // End of use strict



/**
 * Animation on scroll function and init
 */
function aosInit() {
    AOS.init({
        duration: 600,
        easing: 'ease-in-out',
        once: true,
        mirror: false
    });
}
window.addEventListener('load', aosInit);
/**
  * Init typed.js
  */
const selectTyped = document.querySelector('.typed');
if (selectTyped) {
    let typed_strings = selectTyped.getAttribute('data-typed-items');
    typed_strings = typed_strings.split(',');
    new Typed('.typed', {
        strings: typed_strings,
        loop: true,
        typeSpeed: 100,
        backSpeed: 50,
        backDelay: 2000
    });
}

/**
* Init isotope layout and filters
*/

document.querySelectorAll('.isotope-layout').forEach(function (isotopeItem) {
    let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
    let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
    let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

    let container = isotopeItem.querySelector('.isotope-container');
    let initIsotope = new Isotope(container, {
        itemSelector: '.isotope-item',
        layoutMode: layout,
        filter: filter,
        sortBy: sort
    });

    isotopeItem.querySelectorAll('.isotope-filters li').forEach(function (filters) {
        filters.addEventListener('click', function () {
            isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
            this.classList.add('filter-active');
            initIsotope.arrange({
                filter: this.getAttribute('data-filter')
            });
            if (typeof aosInit === 'function') {
                aosInit();
            }
        });
    });
});



const sendButton = document.querySelector('.send-button');

// sendButton.addEventListener('click', handleClick);


function handleClick() {
    const buttonText = sendButton.querySelector('.button-text');
    const sendIcon = sendButton.querySelector('.icon-send');

    sendIcon.style.transform = `scale(0.5) translateX(-200px)`;
    buttonText.textContent = 'Sending';
    buttonText.classList.add('loading');
    buttonText.style.transform = `translateX(-10px)`;

    //fake loading state
    setTimeout(() => {
        buttonText.style.transform = `translateY(80px)`;
        buttonText.classList.remove('loading');


        sendIcon.style.transition = `1000ms ease 230ms`;
        sendIcon.style.transform = `scale(2) translateX(120px)`;


        sendIcon.addEventListener("webkitTransitionEnd", showSentText);


    }, 2000);
}

function showSentText() {
    const buttonText = document.querySelector('.button-text');
    const iconCheck = document.querySelector('.icon-check');

    iconCheck.style.opacity = `1`;

    buttonText.classList.add('notransition');
    buttonText.style.transform = `translateY(-80px)`;
    buttonText.textContent = 'Sent';
    buttonText.offsetHeight;
    buttonText.classList.remove('notransition');


    iconCheck.style.transform = `translateY(0px)`;
    buttonText.style.transform = `translateY(0px)`;

    sendButton.removeEventListener('click', handleClick);
}

document.getElementById("contactForm").addEventListener("submit", async function (e) {
    e.preventDefault();
    const form = e.target;

    // Collect form values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();

    // Validation check
    if (!name || !email || !phone || !message) {
        // alert("⚠️ Please fill in all fields before sending the message.");
        return;
    }

    // Simple email format check (optional but helpful)
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert("⚠️ Please enter a valid email address.");
        return;
    }

    // If all fields are filled and valid, proceed
    const formData = new FormData(form);

    try {
        const response = await fetch("https://formspree.io/f/xldpzgwy", {
            method: "POST",
            body: formData,
            headers: { "Accept": "application/json" }
        });

        if (response.ok) {
            // alert("✅ Message sent successfully!");
            handleClick();
            // form.reset();
            setTimeout(() => form.reset(), 3000);
        } else {
            alert("❌ Failed to send message. Please check your Formspree setup.");
        }
    } catch (error) {
        alert("⚠️ Network error: " + error.message);
    }
});