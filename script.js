/* =========================================
   ALZAM KALEEL
   PORTFOLIO INTERACTIONS
========================================= */


/* =========================================
   REVEAL ANIMATIONS
========================================= */

const revealElements =
    document.querySelectorAll(".reveal");


const revealObserver =
    new IntersectionObserver(

        (entries) => {

            entries.forEach(
                (entry) => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.classList.add(
                            "visible"
                        );

                        revealObserver.unobserve(
                            entry.target
                        );

                    }

                }
            );

        },

        {
            threshold: 0.12
        }

    );


revealElements.forEach(
    (element) => {

        revealObserver.observe(
            element
        );

    }
);



/* =========================================
   RC CAR VIDEO
========================================= */

const rcWrapper =
    document.querySelector(
        ".rc-wrapper"
    );


const rcVideo =
    document.querySelector(
        ".rc-video"
    );


const rcPlay =
    document.querySelector(
        ".rc-play"
    );


const videoTime =
    document.querySelector(
        ".video-time"
    );


if (
    rcWrapper &&
    rcVideo &&
    rcPlay
) {


    function playRCVideo() {

        /*
            Audio is enabled because
            playback happens after a
            user click.
        */

        rcVideo.muted = false;

        rcVideo.volume = 1;


        const promise =
            rcVideo.play();


        if (
            promise !== undefined
        ) {

            promise.then(
                () => {

                    rcWrapper.classList.add(
                        "playing"
                    );

                }
            ).catch(
                (error) => {

                    console.log(
                        "Video playback blocked:",
                        error
                    );

                }
            );

        }

    }



    function pauseRCVideo() {

        rcVideo.pause();

        rcWrapper.classList.remove(
            "playing"
        );

    }



    /* PLAY COVER */

    rcPlay.addEventListener(
        "click",
        (event) => {

            event.stopPropagation();

            playRCVideo();

        }
    );



    /* CLICK VIDEO */

    rcVideo.addEventListener(
        "click",
        (event) => {

            event.stopPropagation();


            if (
                rcVideo.paused
            ) {

                playRCVideo();

            } else {

                pauseRCVideo();

            }

        }
    );



    /* TIME */

    rcVideo.addEventListener(
        "timeupdate",
        () => {

            const current =
                Math.floor(
                    rcVideo.currentTime
                );


            const minutes =
                Math.floor(
                    current / 60
                );


            const seconds =
                current % 60;


            videoTime.textContent =
                `${String(minutes).padStart(2, "0")}:` +
                `${String(seconds).padStart(2, "0")}`;

        }
    );



    /* ENDED */

    rcVideo.addEventListener(
        "ended",
        () => {

            rcWrapper.classList.remove(
                "playing"
            );

            rcVideo.currentTime = 0;

        }
    );

}



/* =========================================
   JOURNEY PROGRESS
========================================= */

const journey =
    document.querySelector(
        ".journey"
    );


const progress =
    document.querySelector(
        ".line-progress"
    );


if (
    journey &&
    progress
) {

    function updateJourneyLine() {

        const rect =
            journey.getBoundingClientRect();


        const viewport =
            window.innerHeight;


        let amount =
            (viewport - rect.top)
            /
            (rect.height + viewport);


        amount =
            Math.max(
                0,
                Math.min(
                    1,
                    amount
                )
            );


        progress.style.height =
            `${amount * 100}%`;

    }


    window.addEventListener(
        "scroll",
        updateJourneyLine,
        {
            passive: true
        }
    );


    updateJourneyLine();

}



/* =========================================
   NAVBAR
========================================= */

const navbar =
    document.querySelector(
        ".navbar"
    );


function updateNavbar() {

    if (
        window.scrollY > 40
    ) {

        navbar.style.background =
            "rgba(8,10,11,.88)";

        navbar.style.borderColor =
            "rgba(255,255,255,.10)";

    } else {

        navbar.style.background =
            "rgba(10,12,13,.72)";

        navbar.style.borderColor =
            "rgba(255,255,255,.075)";

    }

}


window.addEventListener(
    "scroll",
    updateNavbar,
    {
        passive: true
    }
);



/* =========================================
   CURSOR GLOW
========================================= */

const cursorGlow =
    document.createElement(
        "div"
    );


cursorGlow.className =
    "cursor-glow";


document.body.appendChild(
    cursorGlow
);


const cursorStyle =
    document.createElement(
        "style"
    );


cursorStyle.textContent = `

    .cursor-glow {

        position: fixed;

        width: 180px;
        height: 180px;

        border-radius: 50%;

        pointer-events: none;

        z-index: -1;

        background:
            radial-gradient(
                circle,
                rgba(242,201,76,.045),
                transparent 70%
            );

        transform:
            translate(-50%, -50%);

        transition:
            left .15s ease,
            top .15s ease;

        opacity: .65;

    }

`;


document.head.appendChild(
    cursorStyle
);


window.addEventListener(
    "mousemove",
    (event) => {

        cursorGlow.style.left =
            `${event.clientX}px`;

        cursorGlow.style.top =
            `${event.clientY}px`;

    }
);



/* =========================================
   SMOOTH LINKS
========================================= */

document
    .querySelectorAll(
        'a[href^="#"]'
    )
    .forEach(
        (link) => {

            link.addEventListener(
                "click",
                (event) => {

                    const target =
                        document.querySelector(
                            link.getAttribute(
                                "href"
                            )
                        );


                    if (!target) return;


                    event.preventDefault();


                    target.scrollIntoView({

                        behavior: "smooth",

                        block: "start"

                    });

                }
            );

        }
    );



/* =========================================
   SOCIAL CARD TILT
========================================= */

const cards =
    document.querySelectorAll(
        ".social-card"
    );


cards.forEach(
    (card) => {

        card.addEventListener(
            "mousemove",
            (event) => {

                const rect =
                    card.getBoundingClientRect();


                const x =
                    event.clientX -
                    rect.left;


                const y =
                    event.clientY -
                    rect.top;


                const rotateX =
                    ((y / rect.height) - .5)
                    * -3;


                const rotateY =
                    ((x / rect.width) - .5)
                    * 3;


                card.style.transform =
                    `perspective(700px)
                     rotateX(${rotateX}deg)
                     rotateY(${rotateY}deg)
                     translateY(-7px)`;

            }
        );


        card.addEventListener(
            "mouseleave",
            () => {

                card.style.transform =
                    "";

            }
        );

    }
);



/* =========================================
   LOADED
========================================= */

window.addEventListener(
    "load",
    () => {

        document.body.classList.add(
            "loaded"
        );

    }
);