(function ($) {
  "use strict";

  /* =========================================================
     AR HOMES - OPTIMIZED APP.JS
     Keeps Homepage + Gallery functionality
  ========================================================= */


  /* =========================================================
     01. PRELOADER
  ========================================================= */

  $(".ot-preloader").delay(300).animate(
    {
      opacity: "0"
    },
    300,
    function () {
      $(this).css("display", "none");
    }
  );


  /* =========================================================
     02. SCROLL STATE / STICKY HEADER
  ========================================================= */

  let lastScrollTop = 0;
let topActionShown = false;

const headerScrollOffset = 80;
const headerDirectionThreshold = 6;

function updateScrollState(currentScrollTop) {

  const $header = $(".ot-header");

  const scrollDelta =
    currentScrollTop - lastScrollTop;

  const isScrollingDown =
    scrollDelta > headerDirectionThreshold;

  const isScrollingUp =
    scrollDelta < -headerDirectionThreshold;


  /* Scroll To Top */

  const shouldShowTopAction = currentScrollTop > 200;

  if (shouldShowTopAction !== topActionShown) {

    topActionShown = shouldShowTopAction;

    document.querySelectorAll(".top-action-btn").forEach((button) => {
      button.classList.toggle(
        "is-visible",
        topActionShown
      );
    });

  }


  /* Sticky Header */

  if (currentScrollTop > headerScrollOffset) {

    $header.addClass("header-sticky");

    if (
      isScrollingDown &&
      currentScrollTop > 140
    ) {

      $header
        .addClass("header-scroll-hide")
        .removeClass("header-scroll-show");

    } else if (
      isScrollingUp ||
      currentScrollTop <= 140
    ) {

      $header
        .addClass("header-scroll-show")
        .removeClass("header-scroll-hide");

    }

  } else {

    $header.removeClass(
      "header-sticky header-scroll-hide header-scroll-show"
    );

  }


  /* Update Previous Scroll Position */

  lastScrollTop = Math.max(currentScrollTop, 0);

}


  /* =========================================================
     03. LENIS + GSAP SCROLL
  ========================================================= */

  if (
    typeof gsap !== "undefined" &&
    typeof ScrollTrigger !== "undefined"
  ) {

    gsap.registerPlugin(ScrollTrigger);

  }


  let scrollLenis = null;


  if (typeof Lenis === "function") {

    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }

    window.scrollTo(0, 0);

    scrollLenis = new Lenis({

      duration: 1.35,

      smoothWheel: true,

      smoothTouch: false,

      wheelMultiplier: 0.9,

      touchMultiplier: 1,

      lerp: 0.08,

      easing: (t) =>
        1 - Math.pow(1 - t, 4)

    });

    scrollLenis.scrollTo(0, {
      immediate: true
    });
    updateScrollState(0);

    window.addEventListener("load", function () {
      window.scrollTo(0, 0);
      scrollLenis.scrollTo(0, {
        immediate: true
      });
      updateScrollState(0);
      if (typeof ScrollTrigger !== "undefined") {
        ScrollTrigger.refresh();
      }
    });


    if (
      typeof ScrollTrigger !== "undefined"
    ) {

      scrollLenis.on(
        "scroll",
        ScrollTrigger.update
      );

    }


    scrollLenis.on(
      "scroll",
      ({ scroll }) => {

        updateScrollState(scroll);

      }
    );


    function raf(time) {

      scrollLenis.raf(time);

      requestAnimationFrame(raf);

    }


    requestAnimationFrame(raf);


    if (
      typeof ScrollTrigger !== "undefined"
    ) {

      ScrollTrigger.scrollerProxy(
        document.body,
        {

          scrollTop(value) {

            if (arguments.length) {

              scrollLenis.scrollTo(
                value,
                {
                  immediate: true
                }
              );

            }

            return (
              window.scrollY ||
              window.pageYOffset
            );

          },


          getBoundingClientRect() {

            return {

              top: 0,

              left: 0,

              width:
                window.innerWidth,

              height:
                window.innerHeight

            };

          }

        }
      );


      ScrollTrigger.addEventListener(
        "refresh",
        function () {

          scrollLenis.resize();

        }
      );


      ScrollTrigger.refresh();

    }

  } else {

    $(window).on(
      "scroll",
      function () {

        updateScrollState(
          $(this).scrollTop()
        );

      }
    );

  }


  /* =========================================================
     04. MOBILE OFFCANVAS
  ========================================================= */

  const offcanvasElement =
    document.getElementById(
      "staticBackdrop"
    );


  if (offcanvasElement) {

    offcanvasElement.addEventListener(
      "shown.bs.offcanvas",
      function () {

        if (scrollLenis) {
          scrollLenis.stop();
        }

        document.documentElement.style.overflow =
          "hidden";

        document.body.style.overflow =
          "hidden";

      }
    );


    offcanvasElement.addEventListener(
      "hidden.bs.offcanvas",
      function () {

        document.documentElement.style.overflow =
          "";

        document.body.style.overflow =
          "";


        if (scrollLenis) {
          scrollLenis.start();
        }

      }
    );

  }


  /* =========================================================
     05. SCROLL TO TOP
  ========================================================= */

  $(".top-action-btn").on(
    "click",
    function (event) {

      event.preventDefault();


      if (scrollLenis) {

        scrollLenis.scrollTo(
          0,
          {
            duration: 1.2
          }
        );

      } else {

        window.scrollTo({

          top: 0,

          behavior: "smooth"

        });

      }

    }
  );


  /* =========================================================
     06. SPLIT TEXT ANIMATION
  ========================================================= */

  function splitText(element) {

    if (
      !element ||
      element.dataset.splitDone === "true"
    ) {

      return;

    }


    const text =
      element.innerText.trim();


    if (!text) {
      return;
    }


    element.dataset.splitDone =
      "true";


    element.innerHTML = "";


    text.split(" ").forEach(
      function (word, wordIndex, words) {

        const wordSpan =
          document.createElement("span");

        wordSpan.className =
          "split-word";


        [...word].forEach(
          function (char) {

            const charSpan =
              document.createElement(
                "span"
              );

            charSpan.className =
              "split-char";

            charSpan.textContent =
              char;

            wordSpan.appendChild(
              charSpan
            );

          }
        );


        element.appendChild(
          wordSpan
        );


        if (
          wordIndex <
          words.length - 1
        ) {

          element.append(" ");

        }

      }
    );

  }


  function animateSplitText() {

    if (
      typeof gsap === "undefined"
    ) {

      return;

    }


    document
      .querySelectorAll(".split-text")
      .forEach(function (el) {

        splitText(el);


        const chars =
          el.querySelectorAll(
            ".split-char"
          );


        if (!chars.length) {
          return;
        }


        const charCount =
          chars.length;


        const stagger =
          charCount > 50
            ? 0.01
            : charCount > 20
            ? 0.02
            : 0.03;


        gsap.fromTo(

          chars,

          {
            y: "100%",
            opacity: 0,
            filter: "blur(10px)"
          },

          {
            y: "0%",
            opacity: 1,
            filter: "blur(0px)",
            duration: 0.6,
            ease: "power4.out",
            stagger: stagger,

            scrollTrigger:
              typeof ScrollTrigger !==
              "undefined"
                ? {
                    trigger: el,
                    start: "top 80%",
                    toggleActions:
                      "play none none reset"
                  }
                : undefined

          }

        );

      });

  }


  /* =========================================================
     07. SECTION REVEAL
  ========================================================= */

  function initSectionReveal() {

    if (
      typeof gsap === "undefined" ||
      typeof ScrollTrigger === "undefined"
    ) {

      return;

    }


    document
      .querySelectorAll(
        ".animation-section"
      )
      .forEach(function (section) {

        const items =
          section.querySelectorAll(
            ".reveal-item"
          );


        if (!items.length) {
          return;
        }


        const tl =
          gsap.timeline({

            scrollTrigger: {

              trigger: section,

              start: "top 80%",

              toggleActions:
                "play none none none",

              once: true

            }

          });


        items.forEach(
          function (item, index) {

            tl.from(

              item,

              {

                duration: 0.5,

                autoAlpha: 0,

                y: 50

              },

              index * 0.3

            );

          }
        );

      });

  }


  /* =========================================================
     08. MOBILE MENU SUBMENU
  ========================================================= */

  $(".ot-mobile-menu .has-submenu > a")
    .on(
      "click",
      function () {

        const $item =
          $(this).parent(
            ".has-submenu"
          );


        $item
          .siblings(".has-submenu")
          .children(".submenu")
          .slideUp();


        $item
          .siblings(".has-submenu")
          .removeClass(
            "has-submenu-open open"
          );


        $item
          .children(".submenu")
          .slideToggle();


        $item.toggleClass(
          "has-submenu-open"
        );

      }
    );


  /* =========================================================
     09. CIRCULAR TEXT
  ========================================================= */

  const $circleText =
    $("#circleText");


  if ($circleText.length) {

    const text =
      $circleText.text().trim();


    $circleText.html(

      [...text]
        .map(
          function (char, index) {

            return (
              '<span style="transform:rotate(' +
              index * 9.3 +
              'deg)">' +
              char +
              "</span>"
            );

          }
        )
        .join("")

    );

  }


  /* =========================================================
     10. HEADER SEARCH
  ========================================================= */

  $(".header-search-btn").on(
    "click",
    function () {

      $(".ot-header-search")
        .addClass("active");

    }
  );


  $(".header-search-close-btn").on(
    "click",
    function () {

      $(".ot-header-search")
        .removeClass("active");

    }
  );


  /* =========================================================
     11. ⭐ GALLERY / MAGNIFIC POPUP
     
     IMPORTANT:
     DO NOT REMOVE THIS.
     
     Your gallery uses:
     class="image-popup"
  ========================================================= */

  if (
    typeof $.fn.magnificPopup ===
    "function"
  ) {

    $(".image-popup").magnificPopup({

      type: "image",

      gallery: {
        enabled: true
      },

      image: {
        titleSrc: function (item) {

          return item.el
            .closest(
              ".service-details-gallery-thumb"
            )
            .find("img")
            .attr("alt");

        }
      },

      removalDelay: 300,

      mainClass:
        "mfp-fade",

      closeOnContentClick:
        true,

      closeBtnInside:
        true,

      midClick:
        true

    });


    $(".video-popup").magnificPopup({

      type: "iframe",

      removalDelay: 300,

      mainClass:
        "mfp-fade"

    });

  }


  /* =========================================================
     12. COUNTERS
     
     Uses native IntersectionObserver.
     No viewport.jquery dependency required here.
  ========================================================= */

  const counterElements =
    document.querySelectorAll(
      ".counter-item .odometer"
    );


  if (
    counterElements.length
  ) {

    const counterObserver =
      new IntersectionObserver(

        function (
          entries,
          observer
        ) {

          entries.forEach(
            function (entry) {

              if (
                entry.isIntersecting
              ) {

                const counter =
                  entry.target;


                const finalValue =
                  counter.getAttribute(
                    "data-odometer-final"
                  );


                if (
                  finalValue !== null
                ) {

                  counter.innerHTML =
                    finalValue;

                }


                observer.unobserve(
                  counter
                );

              }

            }
          );

        },

        {
          threshold: 0.5
        }

      );


    counterElements.forEach(
      function (counter) {

        counterObserver.observe(
          counter
        );

      }
    );

  }


  /* =========================================================
     13. BANNER TEXT ANIMATION
     
     Kept because homepage may use:
     .text-split / .reveal-item
  ========================================================= */

  function animateActiveSlide(
    $slide
  ) {

    if (
      typeof gsap === "undefined" ||
      typeof SplitType === "undefined"
    ) {

      return;

    }


    const textElements =
      $slide.find(
        ".text-split"
      );


    const items =
      $slide.find(
        ".reveal-item"
      );


    gsap.killTweensOf(
      $slide.find("*")
    );


    const tl =
      gsap.timeline();


    textElements.each(
      function () {

        const el = this;


        if (el.splitType) {

          el.splitType.revert();

        }


        el.splitType =
          new SplitType(
            el,
            {
              types:
                "words, chars",
              tagName:
                "span"
            }
          );


        const words =
          el.querySelectorAll(
            ".word"
          );


        tl.set(
          el,
          {
            autoAlpha: 1
          }
        )
        .fromTo(

          words,

          {
            autoAlpha: 0,
            x: "1em"
          },

          {

            autoAlpha: 1,

            x: 0,

            duration: 0.6,

            ease:
              "power2.out",

            stagger: {
              amount: 0.25
            }

          },

          ">"

        );

      }
    );


    items.each(
      function () {

        tl.fromTo(

          this,

          {
            autoAlpha: 0,
            y: 40
          },

          {
            autoAlpha: 1,
            y: 0,
            duration: 0.5,
            ease:
              "power2.out"
          },

          ">+=0.2"

        );

      }
    );

  }


  /* =========================================================
     14. DESKTOP BANNER SLIDER
  ========================================================= */

  const $bannerSlider =
    $(".ot-banner-slider-one");


  if (
    $bannerSlider.length &&
    typeof $.fn.slick ===
      "function"
  ) {

    $bannerSlider.on(
      "init",
      function (e, slick) {

        animateActiveSlide(
          $(slick.$slides[0])
        );

      }
    );


    $bannerSlider.on(
      "afterChange",
      function (
        e,
        slick,
        current
      ) {

        animateActiveSlide(
          $(slick.$slides[current])
        );

      }
    );


    $bannerSlider.slick({

      dots: true,

      infinite: true,

      slidesToShow: 1,

      slidesToScroll: 1,

      arrows: false,

      autoplay: true,

      autoplaySpeed: 3500,

      speed: 1000,

      fade: false,

      cssEase:
        "ease-in-out",

      pauseOnHover: false

    });

  }


  /* =========================================================
     15. MOBILE BANNER SLIDER
  ========================================================= */

  const $mobileSlider =
    $(".ot-banner-slider-mobile");


  if (
    $mobileSlider.length &&
    typeof $.fn.slick ===
      "function"
  ) {

    $mobileSlider.slick({

      dots: true,

      infinite: true,

      slidesToShow: 1,

      slidesToScroll: 1,

      arrows: false,

      autoplay: true,

      autoplaySpeed: 3500,

      speed: 1000,

      fade: false,

      cssEase:
        "ease-in-out",

      pauseOnHover: false

    });

  }


  /* =========================================================
     16. COMPLETED PROJECTS SWIPER
  ========================================================= */

  const facilitiesElement =
    document.querySelector(
      ".facilities-slider-active"
    );


  if (
    facilitiesElement &&
    typeof Swiper !==
      "undefined"
  ) {

    new Swiper(
      facilitiesElement,
      {

        slidesPerView:
          "auto",

        loopedSlides: 5,

        loop: true,

        autoplay: true,

        speed: 2000,

        effect: "slide",

        spaceBetween: 24,


        breakpoints: {

          1600: {
            slidesPerView: 4
          },

          1400: {
            slidesPerView: 3
          },

          1200: {
            slidesPerView:
              "auto"
          },

          992: {
            slidesPerView: 1
          },

          768: {
            slidesPerView: 1
          },

          576: {
            slidesPerView: 1
          },

          0: {
            slidesPerView: 1
          }

        },


        navigation: {

          prevEl:
            ".nav-prev",

          nextEl:
            ".nav-next"

        },


        pagination: {

          el:
            ".pagingInfo",

          type:
            "fraction",


          renderFraction:
            function (
              currentClass,
              totalClass
            ) {

              return (

                '<span class="' +
                totalClass +
                '"></span>' +

                " / " +

                '<span class="' +
                currentClass +
                '"></span>'

              );

            },


          formatFractionCurrent:
            function (n) {

              return n < 10
                ? "0" + n
                : n;

            },


          formatFractionTotal:
            function (n) {

              return n < 10
                ? "0" + n
                : n;

            }

        }

      }
    );

  }


  /* =========================================================
     17. HOMEPAGE TESTIMONIALS
  ========================================================= */

  const $testimonialContent =
    $(".testimonial-content-slider");

  const $testimonialClients =
    $(".testimonial-client-slider");


  if (
    $testimonialContent.length &&
    $testimonialClients.length &&
    typeof $.fn.slick ===
      "function"
  ) {


    $testimonialContent.slick({

      slidesToShow: 1,

      slidesToScroll: 1,

      arrows: false,

      vertical: true,

      verticalScrolling: true,

      asNavFor:
        ".testimonial-client-slider"

    });


    $testimonialClients.slick({

      slidesToShow: 3,

      slidesToScroll: 1,

      asNavFor:
        ".testimonial-content-slider",

      dots: false,

      arrows: false,

      centerMode: true,

      centerPadding: "0px",

      focusOnSelect: true,

      vertical: true,

      verticalScrolling: true,

      autoplay: true,


      responsive: [

        {

          breakpoint: 992,

          settings: {

            vertical: false,

            verticalScrolling:
              false

          }

        },

        {

          breakpoint: 576,

          settings: {

            slidesToShow: 1,

            centerMode: false,

            vertical: false,

            verticalScrolling:
              false

          }

        }

      ]

    });

  }


  /* =========================================================
     18. GALLERY / SERVICE DETAIL SLIDER
     
     Keep this because other AR Homes pages may use it.
  ========================================================= */

  const $serviceSlider =
    $(".service-details-thumb-slider");


  if (
    $serviceSlider.length &&
    typeof $.fn.slick ===
      "function"
  ) {

    $serviceSlider.slick({

      dots: true,

      infinite: true,

      speed: 800,

      slidesToShow: 1,

      slidesToScroll: 1,

      arrows: false,

      autoplay: true,

      cssEase: "linear"

    });

  }


  /* =========================================================
     19. COTTAGE THUMB SLIDER
  ========================================================= */

  const $cottageSlider =
    $(".cottage-thumb-slider");


  if (
    $cottageSlider.length &&
    typeof $.fn.slick ===
      "function"
  ) {

    $cottageSlider.slick({

      dots: true,

      infinite: true,

      speed: 300,

      slidesToShow: 1,

      slidesToScroll: 1,

      arrows: false,

      autoplay: true,

      cssEase: "linear"

    });

  }


  /* =========================================================
     20. BLOG THUMB SLIDER
  ========================================================= */

  const $blogSlider =
    $(".blog-thumb-slider");


  if (
    $blogSlider.length &&
    typeof $.fn.slick ===
      "function"
  ) {

    $blogSlider.slick({

      dots: false,

      infinite: true,

      speed: 800,

      slidesToShow: 1,

      slidesToScroll: 1,

      arrows: true,

      prevArrow:
        '<span class="prev">' +
        '<i class="bi bi-arrow-left"></i>' +
        "</span>",

      nextArrow:
        '<span class="next">' +
        '<i class="bi bi-arrow-right"></i>' +
        "</span>",

      autoplay: true,

      cssEase: "linear"

    });

  }


  /* =========================================================
     21. FACILITIES ITEM ACCORDION
  ========================================================= */

  $(".all-facilities .single-facility")
    .on(
      "click",
      function () {

        $(".single-facility")
          .removeClass(
            "active"
          );

        $(this)
          .addClass(
            "active"
          );

      }
    );


  /* =========================================================
     22. FAQ
  ========================================================= */

  $(".faq-item .faq-item-icon")
    .on(
      "click",
      function () {

        $(this)
          .siblings(
            ".faq-item-content"
          )
          .slideToggle();


        $(this)
          .parent()
          .toggleClass(
            "active"
          );

      }
    );


  /* =========================================================
     23. NICE SELECT
     
     Only initialize if plugin and select exist.
  ========================================================= */

  if (
    typeof $.fn.niceSelect ===
      "function"
  ) {

    $("select").niceSelect();

  }


  /* =========================================================
     24. DOM READY ANIMATIONS
  ========================================================= */

  $(function () {

    animateSplitText();

    initSectionReveal();

  });


})(jQuery);