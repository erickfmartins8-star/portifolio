

lucide.createIcons();


const secoes = document.querySelectorAll("section, footer");
const links = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let atual = "";

    secoes.forEach(secao => {
        const topo = secao.offsetTop - 100;

        if (window.scrollY >= topo) {
            atual = secao.getAttribute("id");
        }
    });

    links.forEach(link => {
        link.classList.remove("ativo");

        if (link.getAttribute("href") === "#" + atual) {
            link.classList.add("ativo");
        }
    });

});
