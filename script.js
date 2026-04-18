"use string";

const buttonsOpenAccount = document.querySelectorAll(".btn_open_acc");
const modalOverlay = document.querySelector(".modal_overlay");
const buttonCloseModal = document.querySelector(".btn_close_modal");
const buttonLearnMore = document.querySelector(".btn_learn_more");
const section1 = document.querySelector(".section_1");
const navBarLinksContainer = document.querySelector(".link_container");
const headerNav = document.querySelector(".header_nav");
const navLinks = document.querySelectorAll(".nav_link");
const headerLogo = document.querySelector(".logo");
const header = document.querySelector(".header");
const navHeigh = headerNav.getBoundingClientRect().height;
const featureImages = document.querySelectorAll(".features_img");
const btnFeatureContainer = document.querySelector(
  ".features_buttons_container",
);
const sections = document.querySelectorAll(".section");
const buttonsFeatures = document.querySelectorAll(".btnFeature");
const features = document.querySelectorAll("[data-currentFeature]");
const btnSliderLeft = document.querySelector(".btn_arr_left");
const btnSliderRight = document.querySelector(".btn_arr_right");
const slideContainers = document.querySelectorAll(".slide_container");
const dotsContainer = document.querySelector(".dots_container");
// Functions

// Function addOpacity
const addOpacity = function (e) {
  navLinks.forEach((nav) => {
    if (nav !== e.target) {
      nav.classList.add("add_opacity");
      headerLogo.classList.add("add_opacity");
    }
  });
};

// Function remoreOpacity

const removeOpacity = function () {
  navLinks.forEach((nav) => {
    nav.classList.remove("add_opacity");
    headerLogo.classList.remove("add_opacity");
  });
};

// Modal Logic

buttonsOpenAccount.forEach((btn) => {
  btn.addEventListener("click", function (e) {
    e.preventDefault();
    modalOverlay.classList.toggle("hidden");
  });
});

modalOverlay.addEventListener("click", function (e) {
  if (!e.target.classList.contains("modal_overlay")) return;
  modalOverlay.classList.toggle("hidden");
});

buttonCloseModal.addEventListener("click", function () {
  modalOverlay.classList.toggle("hidden");
});

// Learn More button

buttonLearnMore.addEventListener("click", function () {
  section1.scrollIntoView({ behavior: "smooth" });
});

// Navigation Bar Links

navBarLinksContainer.addEventListener("click", function (e) {
  e.preventDefault();
  if (e.target.classList.contains("btn_open_acc")) return;

  const href = e.target.getAttribute("href");
  document.querySelector(`.${href}`).scrollIntoView({ behavior: "smooth" });
});

// Navigation Bar
const headerHeight = headerNav.getBoundingClientRect().height;

headerNav.addEventListener("mouseover", function (e) {
  if (
    e.target.classList.contains("header_nav") ||
    e.target.classList.contains("link_container") ||
    e.target.classList.contains("logo")
  )
    return;

  addOpacity(e);
});

headerNav.addEventListener("mouseout", function () {
  removeOpacity();
});

const options = {
  root: null,
  threshold: 0,
  rootMargin: `-${navHeigh}px`,
};

const stickyNavBar = function (entries) {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) {
      headerNav.classList.add("sticky_nav");
      header.style.paddingTop = `${headerHeight}px`;
    } else {
      headerNav.classList.remove("sticky_nav");
      header.style.paddingTop = `0px`;
    }
  });
};

const sectionObserver = new IntersectionObserver(stickyNavBar, options);

sectionObserver.observe(header);

// Observe feature-images

const lazyLoadImages = function (entries, observer) {
  entries.forEach((entry) => {
    const image = entry.target;
    if (entry.isIntersecting) {
      image.src = image.dataset.src;

      image.addEventListener("load", function () {
        image.classList.remove("blur");
        observer.unobserve(image);
      });
    }
  });
};
const imageObserver = new IntersectionObserver(lazyLoadImages, {
  root: null,
  threshold: 0.3,
  rootMargin: "100px",
});

featureImages.forEach((img) => {
  imageObserver.observe(img);
});

// Observe Sections

const sectionOptions = {
  root: null,
  threshold: 0.1,
};
const showSection = function (entries, observer) {
  entries.forEach((entry) => {
    const section = entry.target;
    if (entry.isIntersecting) {
      section.classList.add("section_revealed");
      observer.unobserve(section);
    }
  });
};

const sectionsObserver = new IntersectionObserver(showSection, sectionOptions);

sections.forEach((section) => {
  sectionsObserver.observe(section);
});

// Button - Features

const removeBtnFeatureActiveClass = function () {
  buttonsFeatures.forEach((btn) => {
    btn.classList.remove("btn_active");
  });
};

const addFeatureHideClass = function () {
  features.forEach((f) => {
    f.classList.add("feature_hide");
  });
};

btnFeatureContainer.addEventListener("click", function (e) {
  const closestElTarget = e.target.closest(".btnFeature");

  if (closestElTarget) {
    const currentBtnDataNumber =
      closestElTarget.getAttribute("data-currentBtn");

    removeBtnFeatureActiveClass();
    closestElTarget.classList.add("btn_active");

    addFeatureHideClass();
    features[currentBtnDataNumber].classList.remove("feature_hide");
  }
});

// Slide Component
let count = 0;
const maxSlides = slideContainers.length;

slideContainers.forEach((slide) => {
  const dot = document.createElement("button");
  dot.classList.add("dot");
  dot.classList.add("transition");
  dot.dataset.dotNum = slide.getAttribute("data-slide");
  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".dot");
dots[0].classList.add("dot--active");

function dotState(e) {
  dots.forEach((dot) => {
    dot.classList.remove("dot--active");
    e.classList.add("dot--active");
  });
}

dotsContainer.addEventListener("click", function (e) {
  const button = e.target;
  const corespondingSlide = button.getAttribute("data-dot-Num");

  if (button.classList.contains("dot")) {
    dotState(button);
    updateSlider(slideContainers[corespondingSlide].getAttribute("data-slide"));
  }
});

const slideRight = function () {
  count = (count + 1) % maxSlides;
  if (count < maxSlides) {
    updateSlider(count);
  } else {
    count = 0;
    updateSlider(count);
  }
  dotState(dots[count]);
};

const slideLeft = function () {
  count = (count - 1 + maxSlides) % maxSlides;
  if (count > -1) {
    updateSlider(count);
  } else {
    count = 2;
    updateSlider(count);
  }
  dotState(dots[count]);
};

btnSliderRight.addEventListener("click", slideRight);
btnSliderLeft.addEventListener("click", slideLeft);

function updateSlider(index) {
  count = index;

  slideContainers.forEach((slide) => {
    slide.style.transform = `translateX(-${count * 130}%)`;
    slide.style.transition = "1s";
  });
}
