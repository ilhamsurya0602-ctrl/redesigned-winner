// Efek scroll halus untuk semua link
document.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
});
