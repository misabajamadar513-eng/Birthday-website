/* =========================================
   PASSWORD
========================================= */

const correctPassword = "1322";

function unlock() {

    const enteredPassword =
        document.getElementById("password").value;

    const lockScreen =
        document.getElementById("lockScreen");

    const intro =
        document.getElementById("intro");

    const error =
        document.getElementById("error");

    if (enteredPassword === correctPassword) {

        lockScreen.style.display = "none";
        intro.style.display = "flex";

        error.innerText = "";

        createHearts();

    } else {

        error.innerText = "Wrong password 😭 Try again ❤️";

        document.getElementById("password").value = "";

    }
}


/* =========================================
   ENTER KEY FOR PASSWORD
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const passwordInput =
        document.getElementById("password");

    passwordInput.addEventListener("keypress", function (event) {

        if (event.key === "Enter") {

            unlock();

        }

    });

});


/* =========================================
   HEARTS ANIMATION
========================================= */

function createHearts() {

    for (let i = 0; i < 25; i++) {

        setTimeout(function () {

            const heart =
                document.createElement("div");

            heart.innerHTML = "❤️";

            heart.style.position = "fixed";
            heart.style.left =
                Math.random() * 100 + "vw";

            heart.style.bottom = "-30px";

            heart.style.fontSize =
                (15 + Math.random() * 25) + "px";

            heart.style.zIndex = "9999";

            heart.style.pointerEvents = "none";

            heart.style.animation =
                "floatHeart 4s linear forwards";

            document.body.appendChild(heart);

            setTimeout(function () {

                heart.remove();

            }, 4000);

        }, i * 150);

    }

}


/* =========================================
   OPEN LETTER
========================================= */

function openLetter() {

    const intro =
        document.getElementById("intro");

    const letterSection =
        document.getElementById("letterSection");

    const memories =
        document.getElementById("memories");

    const finalMessage =
        document.getElementById("finalMessage");

    intro.style.display = "none";

    letterSection.style.display = "flex";

    memories.style.display = "none";

    finalMessage.style.display = "none";

}


/* =========================================
   OPEN ENVELOPE
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const envelope =
        document.querySelector(".envelope");

    if (envelope) {

        envelope.addEventListener("click", function () {

            const letter =
                document.querySelector(".letter");

            letter.style.transform =
                "translateY(-180px)";

            setTimeout(function () {

                document.getElementById(
                    "letterSection"
                ).style.display = "none";

                document.getElementById(
                    "memories"
                ).style.display = "block";

                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });

            }, 1200);

        });

    }

});


/* =========================================
   FINAL MESSAGE
========================================= */

window.addEventListener("scroll", function () {

    const memories =
        document.getElementById("memories");

    const finalMessage =
        document.getElementById("finalMessage");

    if (!memories || !finalMessage) {
        return;
    }

    const bottom =
        window.innerHeight +
        window.scrollY >=
        document.body.offsetHeight - 50;

    if (bottom) {

        finalMessage.style.display = "flex";

    }

});


/* =========================================
   EXTRA FLOATING HEARTS
========================================= */

const heartStyle =
document.createElement("style");

heartStyle.innerHTML = `

@keyframes floatHeart {

    0% {
        transform: translateY(0) rotate(0deg);
        opacity: 1;
    }

    100% {
        transform: translateY(-100vh) rotate(360deg);
        opacity: 0;
    }

}

`;

document.head.appendChild(heartStyle);
