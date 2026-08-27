/* =========================================
   INTERACTIVE 3D PRISM
========================================= */

const prism = document.getElementById("prism");

let rotateX = -12;
let rotateY = -25;

let dragging = false;

let lastX = 0;
let lastY = 0;

let autoRotate = true;


/* Draw prism */

function updatePrism() {

    prism.style.transform =
        `rotateX(${rotateX}deg)
         rotateY(${rotateY}deg)`;

}


/* Initial position */

updatePrism();



/* =========================================
   POINTER DOWN
========================================= */

prism.addEventListener(
    "pointerdown",
    function(event) {

        dragging = true;

        autoRotate = false;

        lastX = event.clientX;
        lastY = event.clientY;

        prism.setPointerCapture?.(
            event.pointerId
        );

    }
);



/* =========================================
   POINTER MOVE
========================================= */

prism.addEventListener(
    "pointermove",
    function(event) {

        if (!dragging) return;


        const movementX =
            event.clientX - lastX;

        const movementY =
            event.clientY - lastY;


        rotateY += movementX * 0.55;

        rotateX -= movementY * 0.55;


        /* Prevent impossible flipping */

        rotateX =
            Math.max(
                -85,
                Math.min(
                    85,
                    rotateX
                )
            );


        lastX = event.clientX;
        lastY = event.clientY;


        updatePrism();

    }
);



/* =========================================
   POINTER UP
========================================= */

function stopDragging() {

    dragging = false;

    /*
       Wait a little before
       auto rotation starts again.
    */

    setTimeout(
        () => {

            autoRotate = true;

        },
        1500
    );

}


prism.addEventListener(
    "pointerup",
    stopDragging
);


prism.addEventListener(
    "pointercancel",
    stopDragging
);



/* =========================================
   AUTO ROTATION
========================================= */

setInterval(
    function() {

        if (
            autoRotate &&
            !dragging
        ) {

            rotateY += 0.35;

            updatePrism();

        }

    },
    30
);



/* =========================================
   KEYBOARD CONTROL
========================================= */

prism.addEventListener(
    "keydown",
    function(event) {

        if (
            event.key ===
            "ArrowLeft"
        ) {

            rotateY -= 12;

        }


        if (
            event.key ===
            "ArrowRight"
        ) {

            rotateY += 12;

        }


        if (
            event.key ===
            "ArrowUp"
        ) {

            rotateX -= 12;

        }


        if (
            event.key ===
            "ArrowDown"
        ) {

            rotateX += 12;

        }


        updatePrism();

    }
);



/* =========================================
   LINK CARD STAGGER ANIMATION
========================================= */

const cards =
    document.querySelectorAll(
        ".link-card"
    );


cards.forEach(
    function(card, index) {

        card.style.animationDelay =
            `${index * 0.07 + 0.15}s`;

    }
);




/* =========================================
   LOADER
========================================= */

window.addEventListener(
    "load",
    function() {

        setTimeout(
            function() {

                document
                    .getElementById(
                        "loader"
                    )
                    .classList
                    .add("hide");

            },
            600
        );

    }
);