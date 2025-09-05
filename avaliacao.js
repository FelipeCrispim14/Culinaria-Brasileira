const estrelas = document.querySelectorAll('.estrela');
    const mensagem = document.getElementById('mensagem');

    estrelas.forEach(estrela => {
        estrela.addEventListener('click', () => {
            const valor = estrela.getAttribute('data-valor');

            estrelas.forEach(s => {
                if(s.getAttribute('data-valor') <= valor){
                    s.classList.add('cheia');
                } else {
                    s.classList.remove('cheia');
                }
            });

            mensagem.style.display = 'block';
        });
    });