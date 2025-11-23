const posts = document.querySelectorAll(".post");
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImage");
const caption = document.getElementById("modalCaption");
const closeBtn = document.getElementById("closeModal");

const captions = {
    1: "Mini donas clásicas 🍩✨",
    2: "Caja especial del día 💗",
    3: "Variedad para todos los gustos 😍",
    4: "Pedidos listos para entregar 🚚💨",
    5: "Nuestros sabores más vendidos 🤤",
    6: "Dulzura en cada mordida 💕",
};

posts.forEach(post => {
    post.addEventListener("click", () => {
        const id = post.dataset.id;

        modalImg.src = post.src;
        caption.innerHTML = `<strong>circulito_vicioso</strong> ${captions[id]}`;

        modal.style.display = "flex";
    });
});

closeBtn.onclick = () => modal.style.display = "none";

window.onclick = (e) => {
    if (e.target === modal) modal.style.display = "none";
};