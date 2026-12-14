/* Comportements du site : menu mobile, en-tête fixe au défilement */
(function ($) {
  "use strict";
  $(window).on("scroll", function () {
    var limite = $(".header-text").height() - $("header").height();
    $("header").toggleClass("background-header", $(window).scrollTop() >= limite);
  });
  $(".menu-trigger").on("click", function () {
    $(this).toggleClass("active");
    $(".header-area .nav").toggle();
  });
  $(".submenu > a").on("click", function () {
    if ($(window).width() < 992) { $(this).next("ul").toggleClass("active"); }
  });
})(window.jQuery);
