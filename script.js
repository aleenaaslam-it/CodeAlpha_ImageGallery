/* =========================================
   CODEALPHA TASK 1
   CREATIVE IMAGE GALLERY
========================================= */


/* =============== SELECT ELEMENTS =============== */

const galleryItems =
    Array.from(
        document.querySelectorAll(".gallery-item")
    );

const filterButtons =
    document.querySelectorAll(".filter-btn");

const searchInput =
    document.getElementById("searchInput");

const clearSearch =
    document.getElementById("clearSearch");

const resultCount =
    document.getElementById("resultCount");

const noResults =
    document.getElementById("noResults");

const lightbox =
    document.getElementById("lightbox");

const lightboxImage =
    document.getElementById("lightboxImage");

const lightboxTitle =
    document.getElementById("lightboxTitle");

const lightboxCategory =
    document.getElementById("lightboxCategory");

const closeBtn =
    document.getElementById("closeBtn");

const prevBtn =
    document.getElementById("prevBtn");

const nextBtn =
    document.getElementById("nextBtn");

const currentNumber =
    document.getElementById("currentNumber");

const totalNumber =
    document.getElementById("totalNumber");


/* =============== VARIABLES =============== */

let activeCategory = "all";

let searchTerm = "";

let visibleItems = [...galleryItems];

let currentIndex = 0;

let touchStartX = 0;

let touchEndX = 0;


/* =============== FILTER + SEARCH =============== */

function updateGallery() {

    visibleItems = [];

    galleryItems.forEach((item, index) => {

        const category =
            item.dataset.category.toLowerCase();

        const title =
            item.dataset.title.toLowerCase();

        const matchesCategory =
            activeCategory === "all" ||
            category === activeCategory;

        const matchesSearch =
            title.includes(searchTerm) ||
            category.includes(searchTerm);


        if (matchesCategory && matchesSearch) {

            item.classList.remove("hidden");

            visibleItems.push(item);

            /*
                Re-run the entrance animation.
            */

            item.style.animation = "none";

            requestAnimationFrame(() => {

                item.style.animation =
                    `galleryIn 0.45s ease ${index * 0.025}s both`;

            });

        } else {

            item.classList.add("hidden");

        }

    });


    /* Update result count */

    const count =
        visibleItems.length;

    resultCount.textContent =
        `Showing ${count} image${count !== 1 ? "s" : ""}`;


    /* Show/hide no-result message */

    if (count === 0) {

        noResults.classList.add("show");

    } else {

        noResults.classList.remove("show");

    }


    /* Search clear button */

    if (searchTerm.length > 0) {

        clearSearch.classList.add("show");

    } else {

        clearSearch.classList.remove("show");

    }

}


/* =============== CATEGORY BUTTONS =============== */

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        activeCategory =
            button.dataset.filter;

        updateGallery();

    });

});


/* =============== SEARCH =============== */

searchInput.addEventListener(
    "input",
    () => {

        searchTerm =
            searchInput.value
                .trim()
                .toLowerCase();

        updateGallery();

    }
);


/* =============== CLEAR SEARCH =============== */

clearSearch.addEventListener(
    "click",
    () => {

        searchInput.value = "";

        searchTerm = "";

        searchInput.focus();

        updateGallery();

    }
);


/* =============== OPEN LIGHTBOX =============== */

galleryItems.forEach(item => {

    const image =
        item.querySelector("img");

    const viewButton =
        item.querySelector(".view-btn");

    const favoriteButton =
        item.querySelector(".favorite-btn");


    /* Open when card is clicked */

    item.addEventListener(
        "click",
        () => {

            const index =
                visibleItems.indexOf(item);

            if (index !== -1) {

                currentIndex = index;

                openLightbox();

            }

        }
    );


    /* Open using expand button */

    viewButton.addEventListener(
        "click",
        event => {

            event.stopPropagation();

            const index =
                visibleItems.indexOf(item);

            if (index !== -1) {

                currentIndex = index;

                openLightbox();

            }

        }
    );


    /* Favorite */

    favoriteButton.addEventListener(
        "click",
        event => {

            event.stopPropagation();

            favoriteButton.classList.toggle(
                "active"
            );


            const icon =
                favoriteButton.querySelector("i");


            if (
                favoriteButton.classList.contains(
                    "active"
                )
            ) {

                icon.classList.remove(
                    "fa-regular"
                );

                icon.classList.add(
                    "fa-solid"
                );

            } else {

                icon.classList.remove(
                    "fa-solid"
                );

                icon.classList.add(
                    "fa-regular"
                );

            }

        }
    );

});


/* =============== OPEN LIGHTBOX =============== */

function openLightbox() {

    if (visibleItems.length === 0) {
        return;
    }


    const item =
        visibleItems[currentIndex];

    const image =
        item.querySelector("img");


    lightboxImage.src =
        image.src;

    lightboxImage.alt =
        image.alt;

    lightboxTitle.textContent =
        item.dataset.title;

    lightboxCategory.textContent =
        item.dataset.category;

    currentNumber.textContent =
        currentIndex + 1;

    totalNumber.textContent =
        visibleItems.length;


    lightbox.classList.add("active");

    lightbox.setAttribute(
        "aria-hidden",
        "false"
    );


    document.body.classList.add(
        "no-scroll"
    );

}


/* =============== CLOSE LIGHTBOX =============== */

function closeLightbox() {

    lightbox.classList.remove("active");

    lightbox.setAttribute(
        "aria-hidden",
        "true"
    );

    document.body.classList.remove(
        "no-scroll"
    );

}


closeBtn.addEventListener(
    "click",
    closeLightbox
);


/* =============== NEXT IMAGE =============== */

function showNextImage() {

    if (visibleItems.length === 0) {
        return;
    }

    currentIndex =
        (currentIndex + 1) %
        visibleItems.length;

    updateLightbox();

}


/* =============== PREVIOUS IMAGE =============== */

function showPreviousImage() {

    if (visibleItems.length === 0) {
        return;
    }

    currentIndex =
        (currentIndex - 1 +
        visibleItems.length) %
        visibleItems.length;

    updateLightbox();

}


nextBtn.addEventListener(
    "click",
    showNextImage
);


prevBtn.addEventListener(
    "click",
    showPreviousImage
);


/* =============== UPDATE LIGHTBOX =============== */

function updateLightbox() {

    const item =
        visibleItems[currentIndex];

    if (!item) {
        return;
    }


    const image =
        item.querySelector("img");


    lightboxImage.style.animation = "none";


    requestAnimationFrame(() => {

        lightboxImage.src =
            image.src;

        lightboxImage.alt =
            image.alt;

        lightboxTitle.textContent =
            item.dataset.title;

        lightboxCategory.textContent =
            item.dataset.category;

        currentNumber.textContent =
            currentIndex + 1;

        totalNumber.textContent =
            visibleItems.length;

        lightboxImage.style.animation =
            "lightboxIn 0.3s ease";

    });

}


/* =============== BACKDROP CLOSE =============== */

lightbox.addEventListener(
    "click",
    event => {

        if (event.target === lightbox) {

            closeLightbox();

        }

    }
);


/* =============== KEYBOARD CONTROLS =============== */

document.addEventListener(
    "keydown",
    event => {

        if (
            !lightbox.classList.contains(
                "active"
            )
        ) {
            return;
        }


        if (event.key === "Escape") {

            closeLightbox();

        }


        if (event.key === "ArrowRight") {

            showNextImage();

        }


        if (event.key === "ArrowLeft") {

            showPreviousImage();

        }

    }
);


/* =============== MOBILE SWIPE =============== */

lightbox.addEventListener(
    "touchstart",
    event => {

        touchStartX =
            event.changedTouches[0].screenX;

    },
    { passive: true }
);


lightbox.addEventListener(
    "touchend",
    event => {

        touchEndX =
            event.changedTouches[0].screenX;

        handleSwipe();

    },
    { passive: true }
);


function handleSwipe() {

    const difference =
        touchStartX - touchEndX;


    if (Math.abs(difference) < 50) {
        return;
    }


    if (difference > 0) {

        showNextImage();

    } else {

        showPreviousImage();

    }

}


/* =============== INITIAL LOAD =============== */

updateGallery();