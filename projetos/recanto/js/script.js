    document.getElementById('formPesquisa').addEventListener('submit', function (event) {
      event.preventDefault();
      const termo = document.getElementById('campoPesquisa').value.trim().toLocaleLowerCase('pt-BR');
      const cards = Array.from(document.querySelectorAll('.theme-card'));
      let encontrados = 0;

      cards.forEach(function (card) {
        const corresponde = termo === '' || card.innerText.toLocaleLowerCase('pt-BR').includes(termo);
        card.closest('.col-md-6').classList.toggle('d-none', !corresponde);
        if (corresponde) encontrados++;
      });

      const secao = document.getElementById('aparecida');
      let aviso = document.getElementById('resultadoPesquisa');
      if (!aviso) {
        aviso = document.createElement('p');
        aviso.id = 'resultadoPesquisa';
        aviso.className = 'text-center small mt-3 mb-0';
        aviso.setAttribute('aria-live', 'polite');
        secao.querySelector('.section-heading').appendChild(aviso);
      }
      aviso.textContent = termo === '' ? 'Mostrando todos os assuntos.' :
        (encontrados > 0 ? encontrados + (encontrados === 1 ? ' assunto encontrado.' : ' assuntos encontrados.') : 'Nenhum assunto encontrado. Tente outra palavra.');
      secao.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    document.getElementById('copiarMensagem').addEventListener('click', function () {
      const mensagem = document.getElementById('textoMensagem').innerText;
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(mensagem).then(function () {
          document.getElementById('copiarMensagem').textContent = 'Mensagem copiada!';
        }).catch(function () { window.prompt('Copie a mensagem abaixo:', mensagem); });
      } else {
        window.prompt('Copie a mensagem abaixo:', mensagem);
      }
    });
