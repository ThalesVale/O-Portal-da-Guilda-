// Script para o carrossel de imagens
document.addEventListener('DOMContentLoaded', function() {
    // Elementos do carrossel
    const carrosselSlides = document.querySelector('.carrossel-slides');
    const slides = document.querySelectorAll('.carrossel-slide');
    const btnEsquerda = document.querySelector('.carrossel-btn-esquerda');
    const btnDireita = document.querySelector('.carrossel-btn-direita');
    
    let slideAtual = 0;
    const totalSlides = slides.length;
    
    // Função para atualizar a posição do carrossel
    function atualizarCarrossel() {
        carrosselSlides.style.transform = `translateX(-${slideAtual * 100}%)`;
    }
    
    // Evento para o botão da direita
    btnDireita.addEventListener('click', function() {
        slideAtual = (slideAtual + 1) % totalSlides;
        atualizarCarrossel();
    });
    
    // Evento para o botão da esquerda
    btnEsquerda.addEventListener('click', function() {
        slideAtual = (slideAtual - 1 + totalSlides) % totalSlides;
        atualizarCarrossel();
    });
    
    // Navegação automática (opcional)
    setInterval(function() {
        slideAtual = (slideAtual + 1) % totalSlides;
        atualizarCarrossel();
    }, 5000);
    
    // Validação do formulário
    const formulario = document.getElementById('form-inscricao');
    if (formulario) {
        formulario.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validação básica
            const nome = document.getElementById('nome').value;
            const email = document.getElementById('email').value;
            const senha = document.getElementById('senha').value;
            const raca = document.getElementById('raca').value;
            
            if (!nome || !email || !senha || !raca) {
                alert('Por favor, preencha todos os campos obrigatórios!');
                return;
            }
            
            if (senha.length < 8) {
                alert('A senha deve ter pelo menos 8 caracteres!');
                return;
            }
            
            // Se tudo estiver válido, enviar o formulário
            alert('Ficha enviada com sucesso! Em breve entraremos em contato.');
            formulario.reset();
        });
    }
});