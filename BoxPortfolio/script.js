const navLists = document.querySelectorAll(".nav-list li");
const resLists = document.querySelectorAll(".res-list");
const resBoxes = document.querySelectorAll(".res-box");
const workLists = document.querySelectorAll(".work-list");
const workBoxes = document.querySelectorAll(".work-box");
const boxed = document.querySelector(".box");
const sects = document.querySelectorAll(".section");
const cursor = document.querySelector(".custom-cursor");

document.addEventListener("mousemove", (e) => {
  cursor.style.left = `${e.clientX}px`;
  cursor.style.top = `${e.clientY}px`;
});

document.querySelectorAll("a, button").forEach((element) => {
  element.addEventListener("mouseenter", () => {
    cursor.classList.add("hover");
  });

  element.addEventListener("mouseleave", () => {
    cursor.classList.remove("hover");
  });
});

navLists.forEach((nav, i) => {
  nav.addEventListener("click", () => {
    const activeNav = document.querySelector(".nav-list li.active");
    if (activeNav) activeNav.classList.remove("active");
    nav.classList.add("active");

    boxed.style.transform = `rotateY(${i * -90}deg)`;

    const activeSection = document.querySelector(".section.active");
    if (activeSection) activeSection.classList.remove("active");
    sects[i].classList.add("active");

    const arr = Array.from(sects);
    const arrSecs = arr.slice(1, -1); // only requires indexes 1, 2, 3 or does not require start and end indexes

    arrSecs.forEach((arrSec) => {
      if (arrSec.classList.contains("active")) {
        sects[4].classList.add("actnow");
      }
    });
    if (sects[0].classList.contains("active")) {
      sects[4].classList.remove("actnow");
    }
  });
});

resLists.forEach((list, i) => {
  list.addEventListener("click", () => {
    document.querySelector(".res-list.active").classList.remove("active");
    list.classList.add("active");

    document.querySelector(".res-box.active").classList.remove("active");
    resBoxes[i].classList.add("active");
  });
});

workLists.forEach((work, i) => {
  work.addEventListener("click", () => {
    document.querySelector(".work-list.active").classList.remove("active");
    work.classList.add("active");

    document.querySelector(".work-box.active").classList.remove("active");
    workBoxes[i].classList.add("active");
  });
});

setTimeout(() => {
  sects[4].classList.remove("active");
}, 1500);

emailjs.init({
  publicKey: "HYMpduI3vPQzOcHcY",
});

const pricingForm = document.getElementById("pricingForm");
const formStatus = document.getElementById("formStatus");

function showStatus(message, type) {
    formStatus.textContent = message;

    formStatus.className = "form-status";
    
    // Trigger animation
    requestAnimationFrame(() => {
        formStatus.classList.add("show", type);
    });
}

if (pricingForm) {
  pricingForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const submitButton = pricingForm.querySelector(
        'button[type="submit"]'
    );

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    showStatus(
        "Sending your message securely...",
        "sending"
    );

    try {
        await emailjs.sendForm(
            "service_evpc4os",
            "template_rmvxg6c",
            pricingForm
        );

        showStatus(
            "Message delivered successfully. Divinedestiny will get back to you soon.",
            "success"
        );

        pricingForm.reset();

        submitButton.textContent = "Message Sent ✓";

        setTimeout(() => {
            submitButton.disabled = false;
            submitButton.textContent = "Send Message";
        }, 3000);

        setTimeout(() => {
            formStatus.classList.remove("show");
        }, 6000);

    } catch (error) {
        console.error("EmailJS Error:", error);

        showStatus(
            "We couldn't deliver your message. Please check your details and try again.",
            "error"
        );

        submitButton.disabled = false;
        submitButton.textContent = "Send Message";
    }
});
}
