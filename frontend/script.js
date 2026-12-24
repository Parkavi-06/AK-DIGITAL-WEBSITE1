
const API_BASE = "http://localhost:8080/api";

// Load categories from Spring Boot backend
async function loadCategories() {
    const serviceGrid = document.querySelector(".service-grid");
    const message = document.getElementById("galleryMessage");

    try {
        const response = await fetch(`${API_BASE}/categories`);

        if (!response.ok) {
            throw new Error("Unable to load categories");
        }

        const categories = await response.json();

        serviceGrid.innerHTML = "";

        const categoryDetails = {
            "Photo Frames": {
                key: "photo",
                description: "Beautiful memories, creatively framed.",
                art: "Memories",
                label: "PHOTO FRAME DESIGNS",
                style: "photo-art"
            },
            "Flex": {
                key: "flex",
                description: "Creative banners for every occasion.",
                art: "Your Day",
                label: "FLEX DESIGNS",
                style: "flex-art"
            },
            "Calendars": {
                key: "calendar",
                description: "Make every day look special.",
                art: "Beautiful",
                label: "CALENDAR DESIGNS",
                style: "calendar-art"
            },
            "Moi Covers": {
                key: "moi",
                description: "Elegant covers for special occasions.",
                art: "Moi Cover",
                label: "TRADITIONAL DESIGNS",
                style: "moi-art"
            }
        };

        categories.forEach((category, index) => {
            const details = categoryDetails[category.categoryName];

            if (!details) return;

            const card = document.createElement("article");
            card.className = "service-card";
            card.dataset.category = details.key;

            const number = String(index + 1).padStart(2, "0");

            card.innerHTML = `
                <span class="service-number">
                    ${number} / COLLECTION
                </span>

                <div class="design-art ${details.style}">
                    <span>${category.categoryName.toUpperCase()}</span>
                    <h3>${details.art}</h3>
                    <small>${details.label}</small>
                </div>

                <h3>${category.categoryName}</h3>
                <p>${details.description}</p>

                <a href="gallery.html?category=${details.key}"
                   class="view-btn">
                   Explore Designs ↗
                </a>
            `;

            serviceGrid.appendChild(card);
        });

        if (message) {
            message.textContent = "Showing all collections.";
        }

    } catch (error) {
        console.error(error);

        if (message) {
            message.textContent =
                "Unable to load collections. Please start the backend.";
        }
    }
}

// Search and category filtering
function setupGalleryControls() {
    const searchInput = document.getElementById("searchInput");
    const categoryButtons = document.querySelectorAll(".category-btn");
    const message = document.getElementById("galleryMessage");

    let selectedCategory = "all";

    function filterCards() {
        const searchText = searchInput.value.toLowerCase();
        const cards = document.querySelectorAll(".service-card");
        let visibleCount = 0;

        cards.forEach(card => {
            const category = card.dataset.category;
            const text = card.textContent.toLowerCase();

            const matchesCategory =
                selectedCategory === "all" ||
                category === selectedCategory;

            const matchesSearch = text.includes(searchText);

            const visible = matchesCategory && matchesSearch;

            card.style.display = visible ? "" : "none";

            if (visible) visibleCount++;
        });

        if (message) {
            message.textContent =
                `${visibleCount} collection(s) found.`;
        }
    }

    categoryButtons.forEach(button => {
        button.addEventListener("click", () => {
            categoryButtons.forEach(btn =>
                btn.classList.remove("active")
            );

            button.classList.add("active");
            selectedCategory = button.dataset.category;

            filterCards();
        });
    });

    searchInput.addEventListener("input", filterCards);
}

document.addEventListener("DOMContentLoaded", () => {
    loadCategories();
    setupGalleryControls();
});
