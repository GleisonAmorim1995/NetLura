alert("Bem-vindo ao Netflix!");
console.log("Script carregado com sucesso!");

// Exemplo de manipulação do DOM   
const welcomeMessage = document.createElement('h1');
welcomeMessage.textContent = "Bem-vindo ao Netflix!";
welcomeMessage.style.color = "#E50914";
welcomeMessage.style.textAlign = "center";
welcomeMessage.style.marginTop = "2rem";    
document.body.insertBefore(welcomeMessage, document.body.firstChild);

// Exemplo de evento de clique
welcomeMessage.addEventListener('click', () => {
    alert("Você clicou na mensagem de boas-vindas!");
}); 

// Exemplo de uso de localStorage para salvar o nome do usuário
const userName = prompt("Qual é o seu nome?");
if (userName) {
    localStorage.setItem('userName', userName);
    welcomeMessage.textContent = `Bem-vindo ao Netflix, ${userName}!`;
}   

