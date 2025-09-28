document.addEventListener('DOMContentLoaded', function() {
    console.log('Página carregada');
    
    const loadingScreen = document.getElementById('loading-screen');
    const loadingVideo = document.getElementById('loading-video');
    const siteContent = document.getElementById('site-content');
    
    // Variável para controlar se o vídeo ESC já foi ativado
    let escVideoAtivado = false;
    
    // Função para mostrar o conteúdo
    function mostrarConteudo() {
        console.log('Mostrando conteúdo do site');
        loadingScreen.style.display = 'none';
        siteContent.style.display = 'block';
    }
    
    // Método 1: Esperar o vídeo terminar (22 segundos)
    loadingVideo.addEventListener('ended', function() {
        console.log('Vídeo terminou (22 segundos)');
        mostrarConteudo();
    });
    
    // Método 2: Timer de fallback baseado na duração do vídeo
    setTimeout(function() {
        console.log('Fallback de 25 segundos ativado');
        mostrarConteudo();
    }, 25000); // 25 segundos (3 segundos a mais que o vídeo)
    
    // Método 3: Clique para pular
    loadingScreen.addEventListener('click', function() {
        console.log('Usuário clicou para pular');
        mostrarConteudo();
    });
    
    // Método 4: Verificar se o vídeo está travado
    setInterval(function() {
        if (loadingVideo.currentTime > 0 && loadingVideo.paused) {
            console.log('Vídeo travado, mostrando conteúdo');
            mostrarConteudo();
        }
    }, 5000);
    
    // Tentar forçar o play do vídeo
    setTimeout(function() {
        loadingVideo.play().catch(function(error) {
            console.log('Erro ao reproduzir vídeo:', error);
        });
    }, 1000);
    
    // Adicionar funcionalidade de hover e clique para os itens
    const items = document.querySelectorAll('.item');
    const descriptionImage = document.getElementById('description-image');
    const descriptionText = document.getElementById('description-text');
    
    items.forEach(item => {
        // Efeito de hover
        item.addEventListener('mouseover', function() {
            const description = this.getAttribute('data-description');
            const image = this.getAttribute('data-image');
            
            // Atualizar a descrição
            descriptionText.textContent = description;
            
            // Atualizar a imagem
            if (image) {
                descriptionImage.style.backgroundImage = `url('${image}')`;
            } else {
                descriptionImage.style.backgroundImage = 'none';
            }
        });
        
        // Efeito de clique para redirecionar
        item.addEventListener('click', function() {
            const link = this.getAttribute('data-link');
            
            if (link) {
                // Adicionar efeito visual de clique
                this.style.transform = 'scale(0.95)';
                
                // Aguardar um pouco para mostrar o efeito e depois redirecionar
                setTimeout(function() {
                    window.open(link, '_blank');
                }, 150);
            }
        });
    });
    
    // Adicionar funcionalidade aos botões USE, INFO, DROP
    const useBtn = document.querySelector('.use');
    const infoBtn = document.querySelector('.Info');
    const dropBtn = document.querySelector('.Soltar');
    
    useBtn.addEventListener('click', function() {
        alert('Funcionalidade USE ativada!');
    });
    
    infoBtn.addEventListener('click', function() {
        alert('Funcionalidade INFO ativada!');
    });
    
    dropBtn.addEventListener('click', function() {
        alert('Funcionalidade DROP ativada!');
    });
    
    // Controle de abertura/fechamento do inventário
    function toggleInventory() {
        const inventory = document.querySelector('.inventory');
        const statz = document.querySelector('.statz');
        const cell = document.querySelector('.cell');
        const itensBtn = document.getElementById('itens-btn');
        const statBtn = document.getElementById('stat-btn');
        const cellBtn = document.getElementById('cell-btn');
        
        // Fechar outras divs se estiverem abertas
        statz.style.display = 'none';
        cell.style.display = 'none';
        statBtn.classList.remove('active');
        cellBtn.classList.remove('active');
        
        // Alternar inventário
        if (inventory.style.display === 'none' || inventory.style.display === '') {
            inventory.style.display = 'block';
            itensBtn.classList.add('active');
        } else {
            inventory.style.display = 'none';
            itensBtn.classList.remove('active');
        }
    }
    
    // Controle de abertura/fechamento do Statz
    function toggleStatz() {
        const inventory = document.querySelector('.inventory');
        const statz = document.querySelector('.statz');
        const cell = document.querySelector('.cell');
        const itensBtn = document.getElementById('itens-btn');
        const statBtn = document.getElementById('stat-btn');
        const cellBtn = document.getElementById('cell-btn');
        
        // Fechar outras divs se estiverem abertas
        inventory.style.display = 'none';
        cell.style.display = 'none';
        itensBtn.classList.remove('active');
        cellBtn.classList.remove('active');
        
        // Alternar Statz
        if (statz.style.display === 'none' || statz.style.display === '') {
            statz.style.display = 'block';
            statBtn.classList.add('active');
        } else {
            statz.style.display = 'none';
            statBtn.classList.remove('active');
        }
    }
    
    // Controle de abertura/fechamento do Cell
    function toggleCell() {
        const inventory = document.querySelector('.inventory');
        const statz = document.querySelector('.statz');
        const cell = document.querySelector('.cell');
        const itensBtn = document.getElementById('itens-btn');
        const statBtn = document.getElementById('stat-btn');
        const cellBtn = document.getElementById('cell-btn');
        
        // Fechar outras divs se estiverem abertas
        inventory.style.display = 'none';
        statz.style.display = 'none';
        itensBtn.classList.remove('active');
        statBtn.classList.remove('active');
        
        // Alternar Cell
        if (cell.style.display === 'none' || cell.style.display === '') {
            cell.style.display = 'block';
            cellBtn.classList.add('active');
        } else {
            cell.style.display = 'none';
            cellBtn.classList.remove('active');
        }
    }
    
    // Adicionar evento de clique ao botão ITEM
    document.getElementById('itens-btn').addEventListener('click', function(e) {
        e.stopPropagation();
        toggleInventory();
    });
    
    // Adicionar evento de clique ao botão STAT
    document.getElementById('stat-btn').addEventListener('click', function(e) {
        e.stopPropagation();
        toggleStatz();
    });
    
    // Adicionar evento de clique ao botão CELL
    document.getElementById('cell-btn').addEventListener('click', function(e) {
        e.stopPropagation();
        toggleCell();
    });
    
    // Adicionar funcionalidade de clique para os contatos
    const contactItems = document.querySelectorAll('.contact-item');
    contactItems.forEach(contact => {
        contact.addEventListener('click', function() {
            const link = this.getAttribute('data-link');
            if (link) {
                this.style.transform = 'scale(0.95)';
                setTimeout(function() {
                    window.open(link, '_blank');
                }, 150);
            }
        });
    });
    
    // Fechar todas as divs ao clicar fora delas
    document.addEventListener('click', function(e) {
        const inventory = document.querySelector('.inventory');
        const statz = document.querySelector('.statz');
        const cell = document.querySelector('.cell');
        const itensBtn = document.getElementById('itens-btn');
        const statBtn = document.getElementById('stat-btn');
        const cellBtn = document.getElementById('cell-btn');
        
        // Se o clique não foi nas divs nem nos botões
        if (!inventory.contains(e.target) && 
            !statz.contains(e.target) && 
            !cell.contains(e.target) &&
            e.target !== itensBtn && 
            e.target !== statBtn && 
            e.target !== cellBtn &&
            !itensBtn.contains(e.target) && 
            !statBtn.contains(e.target) &&
            !cellBtn.contains(e.target)) {
            
            inventory.style.display = 'none';
            statz.style.display = 'none';
            cell.style.display = 'none';
            itensBtn.classList.remove('active');
            statBtn.classList.remove('active');
            cellBtn.classList.remove('active');
        }
    });
    
    // Impedir que cliques dentro das divs as fechem
    document.querySelector('.inventory').addEventListener('click', function(e) {
        e.stopPropagation();
    });
    
    document.querySelector('.statz').addEventListener('click', function(e) {
        e.stopPropagation();
    });
    
    document.querySelector('.cell').addEventListener('click', function(e) {
        e.stopPropagation();
    });
    
    console.log('Aguardando vídeo de 22 segundos...');
    
    // ========== EVENTO ESC COM 5% DE CHANCE ==========
    
    // Event listener para a tecla ESC
    document.addEventListener('keydown', function(e) {
        // Verificar se é a tecla ESC (código 27) e se o vídeo ainda não foi ativado
        if (e.keyCode === 27 && !escVideoAtivado && siteContent.style.display === 'block') {
            e.preventDefault(); // Prevenir comportamento padrão do ESC
            
            // 5% de chance de ativar o vídeo
            const chance = Math.random();
            if (chance <= 0.05) {
                escVideoAtivado = true;
                iniciarVideoESC();
            }
        }
    });

    function iniciarVideoESC() {
        // Criar elementos do vídeo ESC
        const escVideoOverlay = document.createElement('div');
        escVideoOverlay.id = 'esc-video-overlay';
        escVideoOverlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: black;
            z-index: 10000;
            display: flex;
            justify-content: center;
            align-items: center;
        `;
        
        const escVideo = document.createElement('video');
        escVideo.id = 'esc-video';
        escVideo.autoplay = true;
        escVideo.muted = false; // Deixar com áudio se quiser
        escVideo.playsinline = true;
        escVideo.style.cssText = `
            max-width: 100%;
            max-height: 100%;
            object-fit: contain;
        `;
        
        const videoSource = document.createElement('source');
        videoSource.src = 'videos/esc.mp4';
        videoSource.type = 'video/mp4';
        
        escVideo.appendChild(videoSource);
        escVideoOverlay.appendChild(escVideo);
        document.body.appendChild(escVideoOverlay);
        
        // Evento quando o vídeo terminar
        escVideo.addEventListener('ended', function() {
            console.log('Vídeo ESC terminou');
            document.body.removeChild(escVideoOverlay);
            escVideoAtivado = false; // Resetar para permitir futuras ativações
        });
        
        // Evento de clique para pular o vídeo
        escVideoOverlay.addEventListener('click', function() {
            console.log('Usuário pulou vídeo ESC');
            document.body.removeChild(escVideoOverlay);
            escVideoAtivado = false;
        });
        
        // Fallback caso o vídeo não carregue
        escVideo.addEventListener('error', function() {
            console.log('Erro ao carregar vídeo ESC');
            document.body.removeChild(escVideoOverlay);
            escVideoAtivado = false;
        });
        
        // Tentar forçar o play
        escVideo.play().catch(function(error) {
            console.log('Erro ao reproduzir vídeo ESC:', error);
            document.body.removeChild(escVideoOverlay);
            escVideoAtivado = false;
        });
        
        console.log('Vídeo ESC ativado! Chance de 5% funcionou!');
    }
});