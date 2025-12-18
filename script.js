const overlay = document.getElementById("overlay");
const buttons = document.querySelectorAll("[data-modal]");
const modals = document.querySelectorAll(".modal");
const closeButtons = document.querySelectorAll(".close");

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        const modalId = btn.dataset.modal;
        openModal(document.getElementById(modalId));
    });
});

closeButtons.forEach(btn => {
    btn.addEventListener("click", closeAll);
});

overlay.addEventListener("click", closeAll);

function openModal(modal) {
    overlay.style.display = "block";
    modal.style.display = "block";
    setTimeout(() => {
        modal.style.transform = "translate(-50%, -50%) scale(1)";
    }, 10);
}

function closeAll() {
    overlay.style.display = "none";
    modals.forEach(m => {
        m.style.display = "none";
        m.style.transform = "translate(-50%, -50%) scale(0.8)";
    });
}
