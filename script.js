const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isExpanded));
    menuButton.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
    navigation.classList.toggle("is-open", !isExpanded);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      navigation.classList.remove("is-open");
    }
  });
}

const currentYear = document.querySelector("#current-year");
if (currentYear) currentYear.textContent = new Date().getFullYear();

const mapModal = document.querySelector("#map-modal");
const mapModalImage = document.querySelector("#map-modal-image");
const mapModalTitle = document.querySelector("#map-modal-title");
const mapModalDescription = document.querySelector("#map-modal-description");
const mapModalCloseButton = document.querySelector(".map-modal-close");

const closeMapModal = () => {
  if (!mapModal) return;
  mapModal.setAttribute("hidden", "hidden");
  document.body.classList.remove("modal-open");
};

const openMapModal = (trigger) => {
  if (!mapModal || !mapModalImage || !mapModalTitle || !mapModalDescription) return;

  const workCard = trigger.closest(".work-card");
  const title = trigger.dataset.mapTitle || workCard?.querySelector("h3")?.textContent.trim() || trigger.getAttribute("aria-label") || "Map";
  const description = trigger.dataset.mapDescription || workCard?.querySelector(".work-card-caption")?.textContent.trim() || "";
  const imageUrl = trigger.getAttribute("href") || workCard?.querySelector("img")?.getAttribute("src") || "";

  mapModalImage.src = imageUrl;
  mapModalImage.alt = title;
  mapModalTitle.textContent = title;
  mapModalDescription.textContent = description;
  mapModal.removeAttribute("hidden");
  document.body.classList.add("modal-open");
};

document.addEventListener("click", (event) => {
  const trigger = event.target.closest(".work-card-image-link, .work-card-link");
  if (!trigger) {
    if (event.target.closest("[data-close='true']")) {
      closeMapModal();
    }
    return;
  }

  if (trigger.closest("#map-modal")) return;

  const modalOpen = !!mapModal && !mapModal.hasAttribute("hidden");
  if (modalOpen) {
    event.preventDefault();
    closeMapModal();
    return;
  }

  event.preventDefault();
  openMapModal(trigger);
});

if (mapModalCloseButton) {
  mapModalCloseButton.addEventListener("click", closeMapModal);
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mapModal && !mapModal.hasAttribute("hidden")) {
    closeMapModal();
  }
});