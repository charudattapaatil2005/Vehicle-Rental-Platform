
// --- Sticky Navbar on Scroll ---
// const navbar = document.querySelector("nav");
// window.addEventListener("scroll", () => {
//     navbar.classList.toggle("sticky", window.scrollY > 0);
// });

// // --- Mobile Menu Toggle ---
// const menu = document.querySelector(".menu");
// const menuBtn = document.querySelector(".menu-btn");
// const closeBtn = document.querySelector(".close-btn");

// const toggleMenu = () => menu.classList.toggle("active");

// menuBtn?.addEventListener("click", toggleMenu);
// closeBtn?.addEventListener("click", toggleMenu);

// // Close menu on link click
// document.querySelectorAll(".menu a").forEach(link => {
//     link.addEventListener("click", () => menu.classList.remove("active"));
// });

// // --- ScrollReveal Animations ---
// const sr = ScrollReveal({
//     origin: "bottom",
//     distance: "40px",
//     duration: 1000,
//     delay: 400,
//     easing: "ease-in-out"
// });

// sr.reveal(".hero-headlines", { origin: "left" });
// sr.reveal(".hero-page img", { origin: "right" });
// sr.reveal(".about");
// sr.reveal(".about h1", { delay: 500 });
// sr.reveal(".about p", { delay: 700 });
// sr.reveal(".about-info", { delay: 1000 });
// sr.reveal(".collection h1");
// sr.reveal(".collection-container", { delay: 900 });
// sr.reveal(".review h1");
// sr.reveal(".review-container", { delay: 800 });
// sr.reveal(".callout");
// sr.reveal(".contact");

// // --- Booking Form Logic ---
// const dateInput = document.getElementById("date");
// const bikeSelect = document.getElementById("car-type");

// if (dateInput && bikeSelect) {
//     const today = new Date().toISOString().split("T")[0];
//     dateInput.setAttribute("min", today);

//     const disableBookedDates = (bookedDates) => {
//         // Replace date input with a clone to remove old listeners
//         const newDateInput = dateInput.cloneNode(true);
//         newDateInput.id = "date"; // Maintain ID
//         dateInput.parentNode.replaceChild(newDateInput, dateInput);

//         // Reapply the minimum date
//         newDateInput.setAttribute("min", today);

//         newDateInput.addEventListener("input", () => {
//             const selectedDate = newDateInput.value;
//             if (bookedDates.includes(selectedDate)) {
//                 alert("This bike is already booked on the selected date. Please choose another date.");
//                 newDateInput.value = "";
//             }
//         });
//     };

//     const loadBookedDates = async (bikeName) => {
//         try {
//             const res = await fetch(`http://localhost:3000/booked-dates/${encodeURIComponent(bikeName)}`);
//             const data = await res.json();
//             if (data.bookedDates) {
//                 disableBookedDates(data.bookedDates);
//             }
//         } catch (err) {
//             console.error("Error fetching booked dates:", err);
//         }
//     };

//     bikeSelect.addEventListener("change", () => {
//         const selectedBike = bikeSelect.value;
//         if (selectedBike) {
//             loadBookedDates(selectedBike);
//         }
//     });

//     window.addEventListener("DOMContentLoaded", () => {
//         if (bikeSelect.value) {
//             loadBookedDates(bikeSelect.value);
//         }
//     });
// }











// // --- Sticky Navbar on Scroll ---
const navbar = document.querySelector("nav");
window.addEventListener("scroll", () => {
    navbar.classList.toggle("sticky", window.scrollY > 0);
});

// --- Mobile Menu Toggle ---
const menu = document.querySelector(".menu");
const menuBtn = document.querySelector(".menu-btn");
const closeBtn = document.querySelector(".close-btn");

const toggleMenu = () => menu?.classList.toggle("active");

menuBtn?.addEventListener("click", toggleMenu);
closeBtn?.addEventListener("click", toggleMenu);

document.querySelectorAll(".menu a").forEach(link => {
    link.addEventListener("click", () => menu?.classList.remove("active"));
});

// --- ScrollReveal Animations ---
const sr = ScrollReveal({
    origin: "bottom",
    distance: "40px",
    duration: 1000,
    delay: 400,
    easing: "ease-in-out"
});

sr.reveal(".hero-headlines", { origin: "left" });
sr.reveal(".hero-page img", { origin: "right" });
sr.reveal(".about");
sr.reveal(".about h1", { delay: 500 });
sr.reveal(".about p", { delay: 700 });
sr.reveal(".about-info", { delay: 1000 });
sr.reveal(".collection h1");
sr.reveal(".collection-container", { delay: 900 });
sr.reveal(".review h1");
sr.reveal(".review-container", { delay: 800 });
sr.reveal(".callout");
sr.reveal(".contact");

// --- Booking Form Logic ---
const dateInput = document.getElementById("date");
const bikeSelect = document.getElementById("car-type");

if (dateInput && bikeSelect) {
    const today = new Date().toISOString().split("T")[0];
    dateInput.setAttribute("min", today);

    // Replace the date input to reset event listeners and add booked date restriction
    const disableBookedDates = (bookedDates) => {
        const newDateInput = dateInput.cloneNode(true);
        newDateInput.id = "date";
        newDateInput.setAttribute("min", today);

        dateInput.parentNode.replaceChild(newDateInput, dateInput);

        newDateInput.addEventListener("input", () => {
            const selectedDate = newDateInput.value;
            if (bookedDates.includes(selectedDate)) {
                alert("This bike is already booked on the selected date. Please choose another date.");
                newDateInput.value = "";
            }
        });
    };

    const loadBookedDates = async (bikeName) => {
        try {
            const response = await fetch(`http://localhost:3000/booked-dates/${encodeURIComponent(bikeName)}`);
            const data = await response.json();
            if (data.bookedDates?.length > 0) {
                disableBookedDates(data.bookedDates);
            } else {
                console.log("No booked dates found for this bike.");
            }
        } catch (error) {
            console.error("Error loading booked dates:", error);
        }
    };

    // Event: On bike change, fetch dates
    bikeSelect.addEventListener("change", () => {
        const selectedBike = bikeSelect.value;
        if (selectedBike) loadBookedDates(selectedBike);
    });

    // On page load: Load booked dates if a bike is already selected
    window.addEventListener("DOMContentLoaded", () => {
        if (bikeSelect.value) loadBookedDates(bikeSelect.value);
    });
}







