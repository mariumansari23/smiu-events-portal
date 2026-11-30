/* =========================================
   SMIU EVENTS PORTAL
   Event Search & Category Filter
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const searchInput = document.getElementById("eventSearch");
    const categoryFilter = document.getElementById("categoryFilter");
    const events = document.querySelectorAll(".event-item");
    const noResults = document.getElementById("noResults");
    const eventCount = document.getElementById("eventCount");
    const resetButton = document.getElementById("resetFilters");
    const noResultsReset = document.getElementById("noResultsReset");

    // If this script is loaded on another page,
    // exit safely when the event page elements are absent.
    if (!searchInput || !categoryFilter || !events.length) {
        return;
    }

    function filterEvents() {

        const searchTerm = searchInput.value.trim().toLowerCase();
        const selectedCategory = categoryFilter.value;

        let visibleCount = 0;

        events.forEach(function (event) {

            const eventText = event.textContent.toLowerCase();
            const eventCategory = event.dataset.category;

            const matchesSearch = eventText.includes(searchTerm);

            const matchesCategory =
                selectedCategory === "all" ||
                eventCategory === selectedCategory;

            const shouldShow = matchesSearch && matchesCategory;

            event.classList.toggle("d-none", !shouldShow);

            if (shouldShow) {
                visibleCount++;
            }

        });

        // Update event count
        if (eventCount) {

            if (visibleCount === events.length) {
                eventCount.textContent = `Showing ${visibleCount} events`;
            } else {
                eventCount.textContent =
                    `Showing ${visibleCount} of ${events.length} events`;
            }

        }

        // Show or hide no-results message
        if (noResults) {
            noResults.style.display =
                visibleCount === 0 ? "block" : "none";
        }

    }

    // Search by event title or card content
    searchInput.addEventListener("input", filterEvents);

    // Filter by category
    categoryFilter.addEventListener("change", filterEvents);

    // Reset search and filter
    function resetFilters() {

        searchInput.value = "";
        categoryFilter.value = "all";

        filterEvents();

    }

    if (resetButton) {
        resetButton.addEventListener("click", resetFilters);
    }

    if (noResultsReset) {
        noResultsReset.addEventListener("click", resetFilters);
    }

});