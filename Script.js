// on attend que le DOM soit chargé totalement avant d'exécuter le script
document.addEventListener('DOMContentLoaded', function() {

    // selection des elements html par leur id
    const colorBox = document.getElementById('color-box');
    const changeColorButton = document.getElementById('change-color-btn');

    // fonction pour générer une couleur aléatoire en format hexadécimal

    function getRandomColor() {
        const letters = '0123456789ABCDEF';
        let color = '#';
        for (let i = 0; i < 6; i++) {
            // il sagit de piocher au hasard une lettre ou un chiffre parmi les 16 possibles pour construire la couleur
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    }

    // ajout de levenement clic sur le bouton

    changeColorButton.addEventListener('click', function() {
        // on genère une nouvelle couleur aléatoire
        const newColor = getRandomColor();
        // on applique cette couleur comme fond du div color-box
        colorBox.style.backgroundColor = newColor;
    });

});