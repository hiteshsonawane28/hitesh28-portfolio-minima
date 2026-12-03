/***************************************************
==================== JS INDEX ======================
****************************************************

01. PreLoader Js
02. Sticky Js
03. Menu Controls JS
04. offcanvas Menu JS
05. offcanvas two Menu JS
06. Sidebar Js
07. AOS Js
08. Backtotop Js
09. Magnific Popup Js
10. Counter Js
11. Feature Widget Animation Js
12. Service Two Images Hover Animation Js
13. Bg Image For Attribute  Js
14. Mouse active Js





****************************************************/

(function ($) {
  "use strict";

  ////////////////////////////////////////////////////
  // 01. PreLoader Js
  document.addEventListener("DOMContentLoaded", () => {
    // Create GSAP timeline
    const tl = gsap.timeline();
    const svg = document.getElementById("preloaderSvg");
    const curve = "M0 502S175 272 500 272s500 230 500 230V0H0Z";
    const flat = "M0 2S175 1 500 1s500 1 500 1V0H0Z";
    // Text animation
    tl.to(".preloader-heading .load-text, .preloader-heading .cont", {
      delay: 1,
      y: -80,
      opacity: 0,
      duration: 0.6,
    })
      // SVG curve animation
      .to(svg, {
        duration: 0.6,
        attr: { d: curve },
        ease: "power2.inOut",
      })
      // Flatten SVG
      .to(svg, {
        duration: 0.6,
        attr: { d: flat },
        ease: "power2.inOut",
      })
      // Slide preloader up
      .to(".preloader", {
        y: "-130%",
        duration: 0.8,
        ease: "power4.inOut",
      })
      // Remove from DOM flow
      .set(".preloader", {
        display: "none",
        zIndex: -1,
      });
  });

  ////////////////////////////////////////////////////
  // 02. Sticky Js
  $(window).on("scroll", function () {
    if ($(window).scrollTop() >= 260) {
      $(".header").addClass("fixed-header");
    } else {
      $(".header").removeClass("fixed-header");
    }
  });

  ////////////////////////////////////////////////////
  // 03. Menu Controls JS
  $(".tw-hamburger-toggle").on("click", function () {
    $(".tw-header-side-menu").slideToggle("tw-header-side-menu");
  });
  if ($(".tw-main-menu-desktop-copy").length && $(".tw-main-menu-mobile").length) {
    let navContent = document.querySelector(".tw-main-menu-desktop-copy").outerHTML;
    let mobileNavContainer = document.querySelector(".tw-main-menu-mobile");
    mobileNavContainer.innerHTML = navContent;
  }

  ////////////////////////////////////////////////////
  // 04. Offcanvas menu
  const offcanvasMenu = $(".tw-offcanvas-2-area");
  let offcanvasOpener;
  let offcanvasAnimation;

  function closeOffcanvas(restoreFocus = true) {
    if (!offcanvasMenu.hasClass("opened")) return;

    clearTimeout(offcanvasAnimation);
    offcanvasAnimation = setTimeout(() => {
      $(".tw-text-hover-effect-word").removeClass("animated-text");
    }, 1200);

    offcanvasMenu.removeClass("opened").attr("inert", "");
    $(".body-overlay").removeClass("opened");
    offcanvasOpener.setAttribute("aria-expanded", "false");
    if (restoreFocus) offcanvasOpener.focus({ preventScroll: true });
  }

  $(".tw-offcanvas-open-btn").on("click", function () {
    offcanvasOpener = this;
    offcanvasOpener.setAttribute("aria-expanded", "true");
    offcanvasMenu.removeAttr("inert").addClass("opened");
    offcanvasMenu[0].focus({ preventScroll: true });

    clearTimeout(offcanvasAnimation);
    offcanvasAnimation = setTimeout(() => {
      $(".tw-text-hover-effect-word").addClass("animated-text");
    }, 900);
  });

  $(".tw-offcanvas-2-close-btn").on("click", function () {
    closeOffcanvas();
  });

  offcanvasMenu.on("keydown", function (event) {
    if (event.key === "Escape") {
      event.preventDefault();
      closeOffcanvas();
    }
    if (event.key === "Tab") {
      const controls = offcanvasMenu.find("a[href]:visible, button:enabled:visible").filter(function () {
        return getComputedStyle(this).visibility === "visible";
      });
      const first = controls[0];
      const last = controls[controls.length - 1];
      const onMenu = document.activeElement === this;
      const leavingStart = event.shiftKey && document.activeElement === first;
      const leavingEnd = !event.shiftKey && document.activeElement === last;
      if (onMenu || leavingStart || leavingEnd) {
        event.preventDefault();
        (event.shiftKey ? last : first)?.focus();
      }
    }
  });

  ////////////////////////////////////////////////////
  // 06. Sidebar Js
  $(".tw-menu-bar").on("click", function () {
    $(".twoffcanvas").addClass("opened");
    $(".body-overlay").addClass("apply");
  });
  $(".close-btn").on("click", function () {
    $(".twoffcanvas").removeClass("opened");
    $(".body-overlay").removeClass("apply");
  });
  $(".body-overlay").on("click", function () {
    $(".twoffcanvas").removeClass("opened");
    $(".body-overlay").removeClass("apply");
  });

  ////////////////////////////////////////////////////
  // 07. AOS Js
  AOS.init({
    once: false, // animation will happen every time you scroll
    offset: 0, // start animation when element enters the viewport
    anchorPlacement: "top-bottom", // when the bottom of the element hits the bottom of the screen
  });

  // 08. Backtotop Js
  function back_to_top() {
    var btn = $("#back_to_top");
    var btn_wrapper = $(".back-to-top-wrapper");
    $(window).on("scroll", function () {
      if ($(this).scrollTop() > 300) {
        btn_wrapper.addClass("back-to-top-btn-show");
      } else {
        btn_wrapper.removeClass("back-to-top-btn-show");
      }
    });

    btn.on("click", function (e) {
      e.preventDefault();
      $("html, body").animate({ scrollTop: 0 }, 300);
    });
  }
  back_to_top();

  ////////////////////////////////////////////////////
  // 09. Magnific Popup Js
  $(".open-popup").magnificPopup({
    type: "iframe",
    removalDelay: 300,
    mainClass: "mfp-fade",
  });

  ////////////////////////////////////////////////////
  // 10. Counter Js
  new PureCounter();
  new PureCounter({
    filesizing: true,
    selector: ".filesizecount",
    pulse: 2,
  });

  ////////////////////////////////////////////////////
  // 11. Feature Widget Animation Js
  function service_animation() {
    var active_bg = $(".feature-widget .active-bg");
    var element = $(".feature-widget .current");
    $(".feature-widget .feature-2-item").on("mouseenter", function () {
      var e = $(this);
      activeService(active_bg, e);
    });
    $(".feature-widget").on("mouseleave", function () {
      element = $(".feature-widget .current");
      activeService(active_bg, element);
      element.closest(".feature-2-item").siblings().removeClass("mleave");
    });
    activeService(active_bg, element);
  }
  service_animation();
  function activeService(active_bg, e) {
    if (!e.length) {
      return false;
    }
    var topOff = e.offset().top;
    var height = e.outerHeight();
    var menuTop = $(".feature-widget").offset().top;
    e.closest(".feature-2-item").removeClass("mleave");
    e.closest(".feature-2-item").siblings().addClass("mleave");
    active_bg.css({ top: topOff - menuTop + "px", height: height + "px" });
  }
  $(".feature-widget .feature-2-item").on("click", function () {
    $(".feature-widget .feature-2-item").removeClass("current");
    $(this).addClass("current");
  });

  ////////////////////////////////////////////////////
  // 12. Service Two Images Hover Animation Js
  $(".service-two-list-wrap .service-two-list-item").on(
    "mouseenter",
    function () {
      $("#service-two-thumb").removeClass().addClass($(this).attr("rel"));
      $(this).addClass("active").siblings().removeClass("active");
    },
  );

  ////////////////////////////////////////////////////
  // 13. Bg Image For Attribute  Js
  $(".bg-img").each(function () {
    var img = $(this).data("background-image");
    if (img) {
      $(this).css("background-image", "url('" + img + "')");
    }
  });

  ////////////////////////////////////////////////////
  // 14. Mouse active Js
  $(document).ready(function () {
    $(".service-ip-wrapper").on("mouseenter", function () {
      $(this).addClass("active").siblings().removeClass("active");
    });

    $(".service-ip-wrapper").on("mouseenter", function () {
      $(this).addClass("active");
      $(this)
        .parent()
        .siblings()
        .find(".service-ip-wrapper")
        .removeClass("active");
    });
  });

  $(document).ready(function () {
    function initRipples() {
      $(".ripple-image").each(function () {
        var $container = $(this);
        var $img = $container.find("img").first();

        if ($img.length === 0) return;

        var img = new Image();
        img.src = $img.attr("src");

        img.onload = function () {
          var imgURL = img.src;

          $container.css({
            "background-image": "url(" + imgURL + ")",
            "background-size": "cover",
            "background-position": "center center",
          });

          // init ripples plugin
          if (typeof $container.ripples === "function") {
            $container.ripples({
              resolution: 400,
              perturbance: 0.03,
              imageUrl: imgURL,
            });
          }

          $img.hide();
        };
      });
    }

    initRipples();

    function scrollToSection(target) {
      const headerHeight = document.querySelector(".header")?.offsetHeight ?? 0;
      const gap = headerHeight + 16;
      const smoother = window.ScrollSmoother?.get();
      if (smoother) {
        smoother.scrollTo(target.id === "top" ? 0 : target, false, `top ${gap}px`);
      } else {
        const top = target.id === "top" ? 0 : window.scrollY + target.getBoundingClientRect().top - gap;
        window.scrollTo({ top, behavior: "instant" });
      }
    }

    function restoreSectionFromUrl() {
      const target = document.getElementById(window.location.hash.slice(1) || "top");
      if (target) scrollToSection(target);
    }

    // Resolve the initial fragment after page assets and scroll effects are ready.
    if (window.location.hash) {
      if (document.readyState === "complete") restoreSectionFromUrl();
      else window.addEventListener("load", restoreSectionFromUrl, { once: true });
    }
    window.addEventListener("hashchange", restoreSectionFromUrl);

    $(document).on("click", 'a[href^="#"]', function (e) {
      const hash = this.hash;
      const target = document.getElementById(hash.slice(1));
      if (!target || e.isDefaultPrevented() || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      e.preventDefault();
      closeOffcanvas(false);
      if (window.location.hash !== hash) history.pushState(null, "", hash);
      scrollToSection(target);
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    });
  });
})(jQuery);
