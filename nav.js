let anime = document.querySelector('.anime');
let links = document.querySelectorAll('nav a');

links.forEach(link => {
    link.addEventListener('mouseenter', () => {
        anime.style.width = link.offsetWidth + 'px';
        anime.style.left = link.offsetLeft + 'px';
    });

    
    link.addEventListener('mouseleave', () => {
       
    });
});