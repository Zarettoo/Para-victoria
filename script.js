document.addEventListener('DOMContentLoaded', () => {
    const containerCorazones = document.getElementById('corazones-container');
    const btnMagia = document.getElementById('btnMagia');
    const btnParaTi = document.getElementById('btnParaTi');
    const pantallaInicio = document.getElementById('pantalla-inicio');
    const pantallaCancion = document.getElementById('pantalla-cancion');
    const letrasContainer = document.getElementById('letras-container');
    const musica = document.getElementById('musica');


    if (btnMagia) {
        btnMagia.addEventListener('click', () => {
            alert("Te quiero mucho cachetona ❤️"); // El mensaje que pediste
            // Ráfaga extra de corazones
            for(let i = 0; i < 15; i++) {
                setTimeout(() => crearCorazon('❤️'), i * 100);
            }
        });
    }

    // 1. Lluvia de corazones automática
    function crearCorazon(tipo = null) {
        const corazon = document.createElement('div');
        corazon.classList.add('corazon');
        const items = ['❤️', '🌸', '✨', '🕷️', '💖'];
        corazon.innerText = tipo || items[Math.floor(Math.random() * items.length)];
        corazon.style.left = Math.random() * 100 + "vw";
        corazon.style.animationDuration = Math.random() * 3 + 3 + "s";
        containerCorazones.appendChild(corazon);
        setTimeout(() => corazon.remove(), 6000);
    }
    setInterval(() => crearCorazon(), 400);

    // 2. Evento Botón Magia (Solo ráfaga)
    btnMagia.addEventListener('click', () => {
        for(let i = 0; i < 15; i++) {
            setTimeout(() => crearCorazon('❤️'), i * 100);
        }
    });

    // 3. Evento Pantalla Dillom
    const letrasDillom = [
        { texto: "Perdón si es un infierno...", tiempo: 1 },
        { texto: "que yo sea tan intenso.", tiempo: 3 },
        { texto: "Vos sos mi santa, por vos...", tiempo: 5 },
        { texto: "peregrino de rodillas.", tiempo: 7 },
        { texto: "Por vos,", tiempo: 10 },
        { texto: "voy en misión suicida.", tiempo: 12 },
        { texto: "Pierde valor la vida...", tiempo: 16 },
        { texto: "cuando no soy tu diversión.", tiempo: 18
         },
        { texto: "Inventaría un color más oscuro que el negro", tiempo: 22 },
        { texto: "Si vivo un futuro sin vos. ❤️", tiempo: 28 }
    ];

    btnParaTi.addEventListener('click', () => {
        pantallaInicio.style.display = 'none';
        pantallaCancion.style.display = 'flex';
        musica.play();

        // Generar flores en el fondo negro
        setInterval(() => {
            const flor = document.createElement('div');
            flor.classList.add('flor-negra');
            flor.innerText = ['🌸', '✨', '🥀', '🕸️'][Math.floor(Math.random()*4)];
            flor.style.left = Math.random() * 90 + "vw";
            flor.style.top = Math.random() * 90 + "vh";
            pantallaCancion.appendChild(flor);
            setTimeout(() => flor.remove(), 4000);
        }, 500);

        // Mostrar letras
        letrasDillom.forEach(linea => {
            setTimeout(() => {
                letrasContainer.style.opacity = 0;
                setTimeout(() => {
                    letrasContainer.innerText = linea.texto;
                    letrasContainer.style.opacity = 1;
                }, 500);
            }, linea.tiempo * 1000);
        });
    });

    document.getElementById('btnVolver').onclick = () => location.reload();
});