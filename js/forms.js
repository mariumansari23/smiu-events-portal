"use strict";

document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("#societyForm");
    if (!form) return;

    const modalElement = document.querySelector("#joinModal");
    const successMessage = document.querySelector("#societySuccess");
    const selectedSociety = document.querySelector("#selectedSociety");

    document.querySelectorAll(".join-btn[data-society]").forEach((button) => {
        button.addEventListener("click", () => {
            selectedSociety.value = button.dataset.society;
            form.classList.remove("was-validated");
            successMessage.classList.add("d-none");
        });
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        event.stopPropagation();
        form.classList.add("was-validated");

        if (!form.checkValidity()) {
            form.querySelector(":invalid")?.focus();
            return;
        }

        const request = {
            name: document.querySelector("#studentName").value.trim(),
            email: document.querySelector("#studentEmail").value.trim(),
            rollNumber: document.querySelector("#rollNumber").value.trim(),
            society: selectedSociety.value,
            submittedAt: new Date().toISOString()
        };

        try {
            const saved = JSON.parse(localStorage.getItem("smiuSocietyRequests") || "[]");
            saved.push(request);
            localStorage.setItem("smiuSocietyRequests", JSON.stringify(saved));
        } catch (error) {
            console.error("Could not save society request in this browser:", error);
            successMessage.textContent = "Request received, but this browser could not save it locally.";
        }

        form.reset();
        form.classList.remove("was-validated");
        successMessage.classList.remove("d-none");
    });

    modalElement?.addEventListener("hidden.bs.modal", () => {
        form.reset();
        form.classList.remove("was-validated");
        successMessage.classList.add("d-none");
    });
});
