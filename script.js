/* PASSWORD */

const correctPassword = "1322";

function unlock() {

    const entered =
        document.getElementById("password").value;

    if (entered === correctPassword) {

        document.getElementById("lockScreen")
            .style.display = "none";

        document.getElementById("intro")
            .style.display = "flex";

        hearts();

    } else {

        document.getElementById("error").innerText =
            "Oops... wrong password 😭 Try again, Jaaana ❤️";
    }
}


/* PRESS ENTER TO UNLOCK */

document
    .getElementById("password")
    .addEventListener("keydown", function (event) {

        if (event.key === "Enter") {
            unlock();
        }

    });


/* COUNTDOWN TO NEXT 22 AUGUST */

function updateCountdown() {

    const now = new Date();

    let birthday = new Date(
        now.getFullYear(),
        7,
        22,
        0,
        0,
        0
    );

    if (now > birthday) {

        birthday.setFullYear(
            now.getFullYear() + 1
        );
    }

    const difference = birthday - now;

    const days =
        Math.floor(
            difference / (1000 * 60 * 60 * 24)
        );

    const hours =
        Math.floor(
            (difference / (1000 * 60 * 60)) % 24
        );

    const minutes =
        Math.floor(
            (difference / (1000 * 60)) % 60
        );

    const seconds =
        Math.floor(
            (difference / 1000) % 60
        );

    document.getElementById("days").innerText =
        days;

    document.getElementById("hours").innerText =
        hours;

    document.getElementById("minutes").innerText =
        minutes;

    document.getElementById("seconds").innerText =
        seconds;
}


/* UPDATE COUNTDOWN */

setInterval(updateCountdown, 1000);

updateCountdown();


/* START JOURNEY */

function startJourney() {

    document.getElementById("intro")
        .style.display = "none";

    document.getElementById("chapter1")
        .classList.add("active");

    hearts();
}


/* NEXT CHAPTER */

function nextChapter(current) {

    document
        .getElementById("chapter" + current)
        .classList.remove("active");

    document
        .getElementById("chapter" + (current + 1))
        .classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    hearts();
}


/* OPEN ENVELOPE */

function openLetter() {

    const letter =
        document.getElementById("letter");

    if (letter.style.display === "block") {

        letter.style.display = "none";

    } else {

        letter.style.display = "block";

        hearts();
    }
}


/* PHOTO SLIDESHOW */

let currentSlide = 0;

setInterval(function () {

    const slides =
        document.querySelectorAll(".slide");

    const dots =
        document.querySelectorAll(".dot");

    slides[currentSlide]
        .classList.remove("active");

    dots[currentSlide]
        .classList.remove("active");

    currentSlide =
        (currentSlide + 1) % slides.length;

    slides[currentSlide]
        .classList.add("active");

    dots[currentSlide]
        .classList.add("active");

}, 3500);


/* FLOATING HEARTS */

function hearts() {

    for (let i = 0; i < 25; i++) {

        const heart =
            document.createElement("div");

        heart.className = "heart";

        const symbols = [
            "❤️",
            "💖",
            "💕",
            "💗",
            "✨",
            "🌸"
        ];

        heart.innerHTML =
            symbols[
                Math.floor(
                    Math.random() * symbols.length
                )
            ];

        heart.style.left =
            Math.random() * 100 + "vw";

        heart.style.fontSize =
            15 + Math.random() * 25 + "px";

        heart.style.animationDuration =
            3 + Math.random() * 4 + "s";

        document.body.appendChild(heart);

        setTimeout(function () {

            heart.remove();

        }, 7000);
    }
}


/* SHOW FINAL SURPRISE */

function showSurprise() {

    document
        .getElementById("surprise")
        .style.display = "flex";

    hearts();

    fireworks();
}


/* CLOSE FINAL SURPRISE */

function closeSurprise() {

    document
        .getElementById("surprise")
        .style.display = "none";
}


/* FIREWORKS */

function fireworks() {

    for (let i = 0; i < 20; i++) {

        setTimeout(function () {

            const firework =
                document.createElement("div");

            firework.className =
                "firework";

            const fireworksList = [
                "🎆",
                "✨",
                "💥",
                "🎇",
                "🎉"
            ];

            firework.innerHTML =
                fireworksList[
                    Math.floor(
                        Math.random() *
                        fireworksList.length
                    )
                ];

            firework.style.left =
                Math.random() * 90 + "vw";

            firework.style.top =
                Math.random() * 80 + "vh";

            document.body.appendChild(
                firework
            );

            setTimeout(function () {

                firework.remove();

            }, 1500);

        }, i * 150);
    }
          }
