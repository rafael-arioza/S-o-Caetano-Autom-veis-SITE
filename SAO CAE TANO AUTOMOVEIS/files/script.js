const abas = document.querySelectorAll('.aba');
const carros = document.querySelectorAll('#lista-carros .card');

function filtrarMarca(marca) {
    abas.forEach(function (aba) {
        aba.classList.toggle('ativa', aba.dataset.marca === marca);
    });

    carros.forEach(function (carro) {
        carro.hidden = marca !== 'todos' && carro.dataset.marca !== marca;
    });
}

abas.forEach(function (aba) {
    aba.addEventListener('click', function () {
        filtrarMarca(aba.dataset.marca);
    });
});