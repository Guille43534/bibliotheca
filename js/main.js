function filtrar(tipo, boton) {
  var cards = document.querySelectorAll('.card_item');
  var botones = document.querySelectorAll('.boton_filtro');

  botones.forEach(function(btn) {
    btn.classList.remove('active');
  });

  boton.classList.add('active');

  cards.forEach(function(card) {
    if (tipo === 'todos' || card.getAttribute('data-tipo') === tipo) {
      card.style.display = '';
    } else {
      card.style.display = 'none';
    }
  });
}
