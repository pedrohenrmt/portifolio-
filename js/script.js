const botaoMenu = document.getElementById('botao-menu');
const links = document.getElementById('links');
botaoMenu.addEventListener('click', function () {
    links.classList.toggle('aberto');
    botaoMenu.setAttribute('aria-expanded', links.classList.contains('aberto'));
});
const itensMenu = links.querySelectorAll('a');
for (const item of itensMenu) {
    item.addEventListener('click', function () {
        links.classList.remove('aberto');
        botaoMenu.setAttribute('aria-expanded', 'false');
    });
}
const filtros = document.querySelectorAll('.filtro');
const projetos = document.querySelectorAll('.projeto');
for (const filtro of filtros) {
    filtro.addEventListener('click', function () {
        for (const outro of filtros) {
            outro.classList.remove('ativo');
            outro.setAttribute('aria-pressed', 'false');
        }
        filtro.classList.add('ativo');
        filtro.setAttribute('aria-pressed', 'true');
        const tipo = filtro.dataset.tipo;
        for (const projeto of projetos) {
            projeto.hidden = tipo !== 'todos' && projeto.dataset.categoria !== tipo;
        }
    });
}
