
    const hamburguer = document.querySelector(".hamburguer");
    const nav = document.querySelector(".nav");

    // abrir/fechar no clique do botão
    hamburguer.addEventListener("click", () => {
        nav.classList.toggle("active");
        hamburguer.classList.toggle("active");
});

// fechar menu ao clicar fora dele
    document.addEventListener("click", (e) => {
        if (!nav.contains(e.target) && !hamburguer.contains(e.target)) {
            nav.classList.remove("active");
            hamburguer.classList.remove("active");
    }

});