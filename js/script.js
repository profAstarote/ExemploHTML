function abrirAgradecimento() {
    // Busca o elemento pelo ID
    const modal = document.getElementById('janela-modal');
    
    // Verifica se o usuário já viu o modal nesta sessão (opcional)
    // Se quiser que apareça SEMPRE para testar, comente a linha do 'if'
    if (!localStorage.getItem('modalVisualizado')) {
        modal.style.display = 'block';
    }
}

function fecharAgradecimento() {
    const modal = document.getElementById('janela-modal');
    modal.style.display = 'none';
    
    // Salva que o usuário já viu para não incomodar na próxima saída
    localStorage.setItem('modalVisualizado', 'true');
}

// DICA: Para resetar e ver o modal de novo durante seus testes, 
// digite localStorage.clear() no console do navegador (F12).