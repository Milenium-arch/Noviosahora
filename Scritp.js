document.getElementById('yes-btn').addEventListener('click', function() {
    const animationContainer = document.getElementById('animation-container');
    animationContainer.classList.remove('hidden');

    document.getElementById('question').textContent = "Ahora oficialmente somos novios";
    document.querySelector('.buttons').style.display = 'none';

    for (let i = 0; i < 50; i++) {
        const heart = document.createElement('div');
        heart.classList.add('heart-animation');
        heart.style.left = `${Math.random() * 100}vw`;
        heart.style.animationDuration = `${Math.random() * 2 + 3}s`;
        animationContainer.appendChild(heart);
    }
});

document.getElementById('no-btn').addEventListener('click', function() {
    const brokenHeartContainer = document.getElementById('broken-heart-container');
    brokenHeartContainer.classList.remove('hidden');
    
    document.getElementById('question').textContent = "💔";
    document.querySelector('.buttons').style.display = 'none';
    
    // Oculta el corazón roto principal
    const brokenHeart = document.querySelector('.broken-heart');
    brokenHeart.style.display = 'none';

    const fragmentCount = 10;
    for (let i = 0; i < fragmentCount; i++) {
        const piece = document.createElement('div');
        piece.classList.add('broken-heart-piece');
        
        // Asigna variables CSS para la animación de dispersión
        const randomX = Math.random() * 200 - 100;
        const randomY = Math.random() * 200 - 100;
        const randomDeg = Math.random() * 360;
        
        piece.style.setProperty('--rand-x', `${randomX}px`);
        piece.style.setProperty('--rand-y', `${randomY}px`);
        piece.style.setProperty('--rand-deg', `${randomDeg}deg`);
        
        piece.style.animationDelay = `${i * 0.05}s`;
        brokenHeartContainer.appendChild(piece);
    }
});