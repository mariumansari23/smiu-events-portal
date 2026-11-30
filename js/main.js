/* =========================================
   SMIU EVENTS PORTAL
   Shared JavaScript
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // Automatically update footer copyright year
    const copyrightElements =
        document.querySelectorAll("[data-current-year]");

    copyrightElements.forEach(function (element) {
        element.textContent = new Date().getFullYear();
    });

});