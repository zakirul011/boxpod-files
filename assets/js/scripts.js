$(window).on("load resize", function (e) {
  const offsetElement = $(".container").offset().left + 12;
  $(".latestItems").css({
    "padding-left": `${offsetElement}px`,
  });
});

$(window)
  .bind("resize", function () {
    var widths = $(this).width();
    if (widths <= 991) {
      $("h2").addClass("foysal");
      $(".bar").click(function () {
        $(this).toggleClass("active");
        $(".offcanvas-wrapper").toggleClass("active");
      });
    }
  })
  .trigger("resize");

var lastScroll = 0;
window.onscroll = function () {
  let currentScroll =
    document.documentElement.scrollTop || document.body.scrollTop; // Get Current Scroll Value

  if (currentScroll > 0 && lastScroll <= currentScroll) {
    lastScroll = currentScroll;
    document.querySelector(".mobo-fixedSearch").classList.remove("active");
  } else {
    lastScroll = currentScroll;
    document.querySelector(".mobo-fixedSearch").classList.add("active");
  }
};

$(document).ready(function () {
  //nice select
  $("select").niceSelect();

  // package-switch
  $("#package-switch-checkbox").on("change", function () {
    if ($(this).is(":checked")) {
      $("#package-tab-annual").addClass("active");
      $("#package-tab-monthly").removeClass("active");
    } else {
      $("#package-tab-monthly").addClass("active");
      $("#package-tab-annual").removeClass("active");
    }
  });

  // wishlist btn
  $(".btn-wishlist").click(function () {
    $(this).toggleClass("active");
  });

  $(".header").sticky({ topSpacing: 0 });

  if ($(".plp-left").length) {
    var productSlider = new Swiper(".product-slider", {
      spaceBetween: 0,
      centeredSlides: false,
      loop: true,
      direction: "horizontal",
      loopedSlides: 1,
      resizeObserver: true,
    });
    var productThumbs = new Swiper(".product-thumbs", {
      spaceBetween: 3,
      centeredSlides: false,
      loop: true,
      slideToClickedSlide: true,
      direction: "horizontal",
      slidesPerView: 2,
      loopedSlides: 2,
    });
    productSlider.controller.control = productThumbs;
    productThumbs.controller.control = productSlider;
  }
});

// latest-slider
const swiper = new Swiper(".latestItems", {
  // Default parameters
  slidesPerView: "auto",
  spaceBetween: 24,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});

// slick slider
$(".plp-main-img-slider-active-1").slick({
  asNavFor: ".plp-preview-nav-slider-active-1",
  slidesToShow: 1,
  slidesToScroll: 1,
  arrows: false,
  fade: false,
});
$(".plp-preview-nav-slider-active-1").slick({
  asNavFor: ".plp-main-img-slider-active-1",
  slidesToShow: 2,
  slidesToScroll: 1,
  dots: false,
  centerMode: true,
  focusOnSelect: true,
  centerPadding: "0px",
  arrows: false,
});
// 2
$(".plp-main-img-slider-active-2").slick({
  asNavFor: ".plp-preview-nav-slider-active-2",
  slidesToShow: 1,
  slidesToScroll: 1,
  arrows: false,
  fade: false,
});
$(".plp-preview-nav-slider-active-2").slick({
  asNavFor: ".plp-main-img-slider-active-2",
  slidesToShow: 2,
  slidesToScroll: 1,
  dots: false,
  centerMode: true,
  focusOnSelect: true,
  centerPadding: "0px",
  arrows: false,
});
// 3
$(".plp-main-img-slider-active-3").slick({
  asNavFor: ".plp-preview-nav-slider-active-3",
  slidesToShow: 1,
  slidesToScroll: 1,
  arrows: false,
  fade: false,
});
$(".plp-preview-nav-slider-active-3").slick({
  asNavFor: ".plp-main-img-slider-active-3",
  slidesToShow: 2,
  slidesToScroll: 1,
  dots: false,
  centerMode: true,
  focusOnSelect: true,
  centerPadding: "0px",
  arrows: false,
});
// 4
$(".plp-main-img-slider-active-4").slick({
  asNavFor: ".plp-preview-nav-slider-active-4",
  slidesToShow: 1,
  slidesToScroll: 1,
  arrows: false,
  fade: false,
});
$(".plp-preview-nav-slider-active-4").slick({
  asNavFor: ".plp-main-img-slider-active-4",
  slidesToShow: 2,
  slidesToScroll: 1,
  dots: false,
  centerMode: true,
  focusOnSelect: true,
  centerPadding: "0px",
  arrows: false,
});
//5
$(".plp-main-img-slider-active-5").slick({
  asNavFor: ".plp-preview-nav-slider-active-5",
  slidesToShow: 1,
  slidesToScroll: 1,
  arrows: false,
  fade: false,
});
$(".plp-preview-nav-slider-active-5").slick({
  asNavFor: ".plp-main-img-slider-active-5",
  slidesToShow: 2,
  slidesToScroll: 1,
  dots: false,
  centerMode: true,
  focusOnSelect: true,
  centerPadding: "0px",
  arrows: false,
});
