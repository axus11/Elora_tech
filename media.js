// ======================================================
// ELORA TECH — MEDIA PAGE
// media.js
// Premium Subscriber Media Experience
// ======================================================


// ======================================================
// AOS INITIALIZATION
// ======================================================

if (typeof AOS !== "undefined") {
    AOS.init({
        duration: 900,
        once: true,
        offset: 80,
        easing: "ease-out-cubic"
    });
}


// ======================================================
// PAGE LOAD
// ======================================================

window.addEventListener("load", () => {

    document.body.classList.add("page-loaded");

    setTimeout(() => {
        document.body.classList.add("media-ready");
    }, 300);

});


// ======================================================
// MOBILE NAVIGATION
// ======================================================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", (event) => {

        event.stopPropagation();

        navLinks.classList.toggle("mobile-active");
        menuBtn.classList.toggle("active");

        const icon = menuBtn.querySelector("i");

        if (icon) {

            if (navLinks.classList.contains("mobile-active")) {

                icon.classList.remove("fa-bars");
                icon.classList.add("fa-xmark");

            } else {

                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");

            }

        }

    });


    // Keyboard support

    menuBtn.addEventListener("keydown", (event) => {

        if (event.key === "Enter" || event.key === " ") {

            event.preventDefault();

            menuBtn.click();

        }

    });


    // Close menu after clicking link

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("mobile-active");
            menuBtn.classList.remove("active");

            const icon = menuBtn.querySelector("i");

            if (icon) {

                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");

            }

        });

    });


    // Close menu outside

    document.addEventListener("click", (event) => {

        if (
            !navLinks.contains(event.target) &&
            !menuBtn.contains(event.target)
        ) {

            navLinks.classList.remove("mobile-active");
            menuBtn.classList.remove("active");

            const icon = menuBtn.querySelector("i");

            if (icon) {

                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");

            }

        }

    });

}


// ======================================================
// STICKY NAVBAR
// ======================================================

const header = document.querySelector("header");

function updateNavbar() {

    if (!header) return;

    if (window.scrollY > 50) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

}

window.addEventListener("scroll", updateNavbar, {
    passive: true
});

updateNavbar();


// ======================================================
// CURSOR GLOW
// ======================================================

const cursorGlow = document.createElement("div");

cursorGlow.className = "cursor-glow";

Object.assign(cursorGlow.style, {

    position: "fixed",
    width: "25px",
    height: "25px",
    borderRadius: "50%",
    pointerEvents: "none",
    zIndex: "99999",
    background: "rgba(0,198,255,.45)",
    filter: "blur(14px)",
    transform: "translate(-50%, -50%)",
    opacity: "0",
    transition: "opacity .25s ease"

});

document.body.appendChild(cursorGlow);


let mouseX = 0;
let mouseY = 0;
let glowX = 0;
let glowY = 0;


window.addEventListener("mousemove", (event) => {

    mouseX = event.clientX;
    mouseY = event.clientY;

    cursorGlow.style.opacity = "1";

});


function animateCursor() {

    glowX += (mouseX - glowX) * 0.15;
    glowY += (mouseY - glowY) * 0.15;

    cursorGlow.style.left = glowX + "px";
    cursorGlow.style.top = glowY + "px";

    requestAnimationFrame(animateCursor);

}

animateCursor();


window.addEventListener("touchstart", () => {

    cursorGlow.style.display = "none";

}, {
    once: true
});


// ======================================================
// SMOOTH SCROLL
// ======================================================

document.querySelectorAll("a[href^='#']").forEach(anchor => {

    anchor.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const target = document.querySelector(targetId);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


// ======================================================
// MEDIA SEARCH
// ======================================================

const searchInput =
    document.querySelector("#mediaSearch");

const mediaCards =
    document.querySelectorAll(".media-card");


if (searchInput && mediaCards.length) {

    searchInput.addEventListener("input", () => {

        const searchValue =
            searchInput.value
                .toLowerCase()
                .trim();

        mediaCards.forEach(card => {

            const text =
                card.innerText.toLowerCase();

            if (text.includes(searchValue)) {

                card.style.display = "";

                requestAnimationFrame(() => {
                    card.style.opacity = "1";
                    card.style.transform = "translateY(0)";
                });

            } else {

                card.style.opacity = "0";
                card.style.transform = "translateY(15px)";

                setTimeout(() => {

                    if (!text.includes(searchValue)) {
                        card.style.display = "none";
                    }

                }, 250);

            }

        });

    });

}


// ======================================================
// CATEGORY FILTER
// ======================================================

const filterButtons =
    document.querySelectorAll("[data-filter]");


if (filterButtons.length) {

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            const filter =
                button.dataset.filter;

            mediaCards.forEach(card => {

                const category =
                    card.dataset.category;

                if (
                    filter === "all" ||
                    category === filter
                ) {

                    card.style.display = "";

                    requestAnimationFrame(() => {

                        card.style.opacity = "1";
                        card.style.transform =
                            "translateY(0)";

                    });

                } else {

                    card.style.opacity = "0";
                    card.style.transform =
                        "translateY(15px)";

                    setTimeout(() => {

                        if (
                            card.dataset.category !== filter
                        ) {

                            card.style.display = "none";

                        }

                    }, 250);

                }

            });

        });

    });

}


// ======================================================
// VIDEO MODAL
// ======================================================

const videoModal =
    document.querySelector("#videoModal");

const videoFrame =
    document.querySelector("#videoFrame");

const videoClose =
    document.querySelector(".video-close");


function openVideo(videoURL) {

    if (!videoModal || !videoFrame) return;

    videoFrame.src = videoURL;

    videoModal.classList.add("active");

    document.body.classList.add("modal-open");

}


function closeVideo() {

    if (!videoModal || !videoFrame) return;

    videoModal.classList.remove("active");

    document.body.classList.remove("modal-open");

    setTimeout(() => {

        videoFrame.src = "";

    }, 300);

}


// Video buttons

document.querySelectorAll("[data-video]").forEach(button => {

    button.addEventListener("click", () => {

        const videoURL =
            button.dataset.video;

        if (videoURL) {

            openVideo(videoURL);

        }

    });

});


// Close button

if (videoClose) {

    videoClose.addEventListener("click", closeVideo);

}


// Click outside modal

if (videoModal) {

    videoModal.addEventListener("click", (event) => {

        if (event.target === videoModal) {

            closeVideo();

        }

    });

}


// ESC key

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        closeVideo();

    }

});


// ======================================================
// LOCKED CONTENT
// ======================================================

const lockedCards =
    document.querySelectorAll(".locked, [data-locked]");


lockedCards.forEach(card => {

    card.addEventListener("click", (event) => {

        event.preventDefault();

        showSubscriberMessage();

    });

});


// ======================================================
// SUBSCRIBER MESSAGE
// ======================================================

function showSubscriberMessage() {

    let message =
        document.querySelector(".subscriber-message");


    if (!message) {

        message =
            document.createElement("div");

        message.className =
            "subscriber-message";

        message.innerHTML = `

            <div class="subscriber-message-box">

                <button class="message-close">
                    <i class="fas fa-xmark"></i>
                </button>

                <div class="message-icon">
                    <i class="fas fa-lock"></i>
                </div>

                <h3>
                    ELORA Subscribers Only
                </h3>

                <p>
                    This documentary is exclusive
                    to ELORA Media subscribers.
                </p>

                <a href="join.html"
                   class="primary-btn">

                    Become a Subscriber

                </a>

            </div>

        `;

        document.body.appendChild(message);


        const closeButton =
            message.querySelector(".message-close");


        closeButton.addEventListener("click", () => {

            message.classList.remove("active");

        });

    }


    requestAnimationFrame(() => {

        message.classList.add("active");

    });

}


// ======================================================
// FEATURED VIDEO
// ======================================================

const featuredVideo =
    document.querySelector("[data-featured-video]");


if (featuredVideo) {

    featuredVideo.addEventListener("click", () => {

        const videoURL =
            featuredVideo.dataset.featuredVideo;

        if (videoURL) {

            openVideo(videoURL);

        }

    });

}


// ======================================================
// VIDEO CARD HOVER EFFECT
// ======================================================

mediaCards.forEach(card => {

    card.addEventListener("mousemove", (event) => {

        if (window.innerWidth <= 900) return;

        const rect =
            card.getBoundingClientRect();

        const x =
            event.clientX - rect.left;

        const y =
            event.clientY - rect.top;

        const rotateX =
            ((y / rect.height) - 0.5) * -5;

        const rotateY =
            ((x / rect.width) - 0.5) * 5;

        card.style.transform =
            `translateY(-8px)
             perspective(900px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)`;

    });


    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "translateY(0) perspective(900px) rotateX(0) rotateY(0)";

    });

});


// ======================================================
// PLAY BUTTON RIPPLE
// ======================================================

document.querySelectorAll(".play-btn").forEach(button => {

    button.addEventListener("click", function (event) {

        const ripple =
            document.createElement("span");

        Object.assign(ripple.style, {

            position: "absolute",
            width: "10px",
            height: "10px",
            borderRadius: "50%",
            background: "rgba(255,255,255,.55)",
            transform: "translate(-50%, -50%)",
            pointerEvents: "none"

        });


        const rect =
            button.getBoundingClientRect();


        ripple.style.left =
            (event.clientX - rect.left) + "px";

        ripple.style.top =
            (event.clientY - rect.top) + "px";


        button.style.position = "relative";
        button.style.overflow = "hidden";

        button.appendChild(ripple);


        ripple.animate(
            [
                {
                    transform:
                        "translate(-50%, -50%) scale(1)",
                    opacity: .7
                },
                {
                    transform:
                        "translate(-50%, -50%) scale(20)",
                    opacity: 0
                }
            ],
            {
                duration: 600,
                easing: "ease-out"
            }
        );


        setTimeout(() => {

            ripple.remove();

        }, 650);

    });

});


// ======================================================
// SCROLL REVEAL
// ======================================================

const revealElements =
    document.querySelectorAll(
        ".media-card, .featured-media, .media-section, .subscriber-section"
    );


if (revealElements.length) {

    revealElements.forEach(element => {

        element.style.opacity = "0";
        element.style.transform =
            "translateY(35px)";

        element.style.transition =
            "opacity .8s ease, transform .8s ease";

    });


    const revealObserver =
        new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) return;

                    entry.target.style.opacity = "1";

                    entry.target.style.transform =
                        "translateY(0)";

                    observer.unobserve(entry.target);

                });

            },
            {
                threshold: .12
            }
        );


    revealElements.forEach(element => {

        revealObserver.observe(element);

    });

}


// ======================================================
// VIDEO PROGRESS / WATCH MEMORY
// ======================================================

const mediaVideos =
    document.querySelectorAll("video[data-media-id]");


mediaVideos.forEach(video => {

    const id =
        video.dataset.mediaId;

    if (!id) return;


    const savedTime =
        localStorage.getItem(
            `elora-video-${id}`
        );


    if (savedTime) {

        video.currentTime =
            parseFloat(savedTime);

    }


    video.addEventListener("timeupdate", () => {

        localStorage.setItem(
            `elora-video-${id}`,
            video.currentTime
        );

    });

});


// ======================================================
// VIDEO FULLSCREEN
// ======================================================

document.querySelectorAll("[data-fullscreen]").forEach(button => {

    button.addEventListener("click", () => {

        const targetSelector =
            button.dataset.fullscreen;

        const target =
            document.querySelector(targetSelector);

        if (!target) return;


        if (target.requestFullscreen) {

            target.requestFullscreen();

        } else if (target.webkitRequestFullscreen) {

            target.webkitRequestFullscreen();

        }

    });

});


// ======================================================
// SUBSCRIBER STATUS
// ======================================================
//
// Front-end only.
// This is NOT real authentication/security.
// Real subscriber protection must be handled
// server-side.
//

const subscriberStatus =
    localStorage.getItem("eloraSubscriber");


function updateSubscriberUI() {

    const lockedContent =
        document.querySelectorAll(
            ".subscriber-only, [data-subscriber-only]"
        );


    if (subscriberStatus === "true") {

        document.body.classList.add(
            "subscriber-active"
        );


        lockedContent.forEach(content => {

            content.classList.remove("locked");

            content.removeAttribute("data-locked");

        });

    } else {

        document.body.classList.remove(
            "subscriber-active"
        );

    }

}


updateSubscriberUI();


// ======================================================
// DEMO SUBSCRIBER LOGIN
// ======================================================

document.querySelectorAll(
    "[data-subscribe-demo]"
).forEach(button => {

    button.addEventListener("click", () => {

        localStorage.setItem(
            "eloraSubscriber",
            "true"
        );

        document.body.classList.add(
            "subscriber-active"
        );

        location.reload();

    });

});


// ======================================================
// LOGOUT / RESET DEMO
// ======================================================

document.querySelectorAll(
    "[data-subscriber-logout]"
).forEach(button => {

    button.addEventListener("click", () => {

        localStorage.removeItem(
            "eloraSubscriber"
        );

        location.reload();

    });

});


// ======================================================
// BACK TO TOP
// ======================================================

const backTop =
    document.querySelector(".back-top");


if (backTop) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 500) {

            backTop.classList.add("show");

        } else {

            backTop.classList.remove("show");

        }

    });


    backTop.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}


// ======================================================
// RESPONSIVE RESET
// ======================================================

window.addEventListener("resize", () => {

    if (window.innerWidth > 900) {

        if (navLinks) {

            navLinks.classList.remove(
                "mobile-active"
            );

        }

        if (menuBtn) {

            menuBtn.classList.remove("active");

            const icon =
                menuBtn.querySelector("i");

            if (icon) {

                icon.classList.remove("fa-xmark");

                icon.classList.add("fa-bars");

            }

        }

    }

});


// ======================================================
// CONSOLE EASTER EGG 😎
// ======================================================

console.log(`
███████╗██╗      ██████╗ ██████╗ █████╗
██╔════╝██║     ██╔═══██╗██╔══██╗██╔══██╗
█████╗  ██║     ██║   ██║██████╔╝███████║
██╔══╝  ██║     ██║   ██║██╔══██╗██╔══██║
███████╗███████╗╚██████╔╝██║  ██║██║  ██║
╚══════╝╚══════╝ ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝

ELORA TECH
MEDIA NETWORK

Premium Media System Initialized 🎬
Subscriber Experience Loaded 🔐
`);