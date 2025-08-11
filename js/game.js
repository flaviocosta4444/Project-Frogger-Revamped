let isPaused = false;

let animationId;

function animate() {
    animationId = requestAnimationFrame(animate);
    if (!isPaused) {
        // atualizar objetos e renderizar
        renderer.render(scene, camera);
    }
}

// Evento de tecla ESC
window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !isPaused) {
        pauseGame();
    }
});


function showPauseMenu() {
    document.getElementById('pauseMenu').style.display = 'flex';
    cancelAnimationFrame(animationId); // Pausa a animação
}

function hidePauseMenu() {
    document.getElementById('pauseMenu').style.display = 'none';
    animate(); // Retoma a animação
}

function pauseGame() {
    isPaused = true;
    cancelAnimationFrame(animationId);
    document.getElementById('pauseMenu').style.display = 'flex';
}


function resumeGame() {
    isPaused = false;
    document.getElementById('pauseMenu').style.display = 'none';
    animate(); // retoma o jogo
}

function exitGame() {
    window.location.reload(); // Ou redirecionar para o menu principal
}

// Verificar se o THREE está disponível globalmente
if (typeof THREE === 'undefined') {
    console.error("THREE não está disponível. Verifique se a biblioteca foi carregada.");
    document.getElementById('loading').textContent = 'Erro: Three.js não está disponível!';
    document.getElementById('loading').style.color = 'red';
    throw new Error("THREE não está disponível");
}

// Verificar se o TWEEN está disponível
if (typeof TWEEN === 'undefined') {
    console.error("TWEEN não está disponível. Verifique se a biblioteca foi carregada.");
    document.getElementById('loading').textContent = 'Erro: TWEEN.js não está disponível!';
    document.getElementById('loading').style.color = 'red';
    throw new Error("TWEEN não está disponível");
}

// Verificar se o GLTFLoader está disponível
if (typeof THREE.GLTFLoader === 'undefined') {
    console.error("GLTFLoader não está disponível. Verifique se a biblioteca foi carregada.");
    document.getElementById('loading').textContent = 'Erro: GLTFLoader não está disponível!';
    document.getElementById('loading').style.color = 'red';
    throw new Error("GLTFLoader não está disponível");
}

console.log("Iniciando configuração do jogo com Three.js versão:", THREE.REVISION);

// Configurações do jogo
const config = {
    gridSize: 15,
    cellSize: 1.5,
    // Paleta de cores renovada para um sapo mais cartunesco
    mainColor: 0x558B2F,     // Verde mais escuro para o corpo principal (escurecido)
    darkColor: 0x33691E,     // Verde ainda mais escuro para detalhes (escurecido)
    bellyColor: 0xC5E1A5,    // Verde claro para a barriga (ajustado para mais contraste)
    spotColor: 0x1B5E20,     // Verde muito escuro para manchas (escurecido)
    eyeOuterColor: 0xFFFFFF, // Branco para o exterior dos olhos
    eyeInnerColor: 0xF0F4C3, // Amarelo claro para íris (ajustado para mais contraste)
    pupilColor: 0x000000,    // Preto para pupilas (completamente preto para destacar mais)
    webColor: 0x7CB342,      // Verde médio para membranas (escurecido)
    mouthColor: 0xD32F2F,    // Vermelho mais escuro para a boca (escurecido)
    cheekColor: 0xFFCCBC,    // Rosa claro para bochechas
    // Outras configurações do jogo
    gridColor: 0x2C3E50,
    gridLineColor: 0x34495E,
    roadColor: 0x333333,     // Estrada mais escura (quase preto)
    waterColor: 0x3498DB,    // Azul para água (restaurado)
    safeZoneColor: 0x27AE60, // Verde para zonas seguras (restaurado)
    backgroundColor: 0x1e3d59,
    groundColor: 0x2e6830,   // Verde escuro para o terreno (restaurado)
    groundSize: 300,         // Tamanho do terreno estendido
    fogColor: 0x1e3d59,      // Cor da névoa (mesma do background para transição suave)
    fogNear: 80,             // Onde a névoa começa (mais longe)
    fogFar: 200,             // Onde a névoa está completamente densa (mais longe)
    // Novas cores para os terrenos contínuos
    grassColor: 0x27AE60,    // Verde para relva
    roadExtColor: 0x333333,  // Atualizado para mesmo cinza escuro da estrada
    waterExtColor: 0x3498DB, // Azul para rio estendido
    // Configurações dos elementos decorativos
    treeColors: {
        trunk: 0x8B4513,     // Castanho para troncos
        leaves: 0x2E8B57     // Verde escuro para folhas
    },
    bushColors: {
        main: 0x3A9D23,      // Verde médio para arbustos
        highlight: 0x4DB846  // Verde mais claro para detalhes
    },
    flowerColors: [
        0xF44336,           // Vermelho
        0xE91E63,           // Rosa
        0xFFC107,           // Amarelo
        0xFFEB3B,           // Amarelo claro
        0xFFFFFF            // Branco
    ],
    rockColors: [
        0x9E9E9E,           // Cinza
        0x757575,           // Cinza escuro
        0xAAAAAA            // Cinza claro
    ],
    // Densidade dos elementos decorativos (0.0 a 1.0)
    decorationDensity: 0.3,
    // Probabilidade de cada tipo de decoração
    decorationProbability: {
        tree: 0.2,           // Árvores
        bush: 0.4,           // Arbustos
        flower: 0.3,         // Flores
        rock: 0.1            // Rochas
    },
    animationDuration: 60,
    jumpHeight: 0.7,
    preparationTime: 20,
    landingTime: 10,
    rotationDuration: 20,
    
    // Configurações de veículos
    vehicleTypes: [
        { name: 'CarroCitadino', size: 1, height: 0.30, width: 0.8, probability: 0.20 },
        { name: 'CarroComum', size: 2, height: 0.35, width: 0.8, probability: 0.20 },
        { name: 'CarroDesportivo', size: 2, height: 0.25, width: 0.8, probability: 0.15 },
        { name: 'Jeep', size: 2, height: 0.55, width: 0.8, probability: 0.15 },
        { name: 'CarrinhaPassageiros', size: 3, height: 0.65, width: 0.8, probability: 0.10 },
        { name: 'CarrinhaMercadorias', size: 3, height: 0.60, width: 0.8, probability: 0.10 },
        { name: 'Camiao', size: 4, height: 0.70, width: 0.8, probability: 0.05 },
        { name: 'Autocarro', size: 5, height: 0.75, width: 0.8, probability: 0.05 }
    ],
    // Cores possíveis para veículos
    vehicleColors: [
        0xD50000, // Vermelho
        0x2962FF, // Azul
        0x00C853, // Verde
        0xFFD600, // Amarelo
        0xAA00FF, // Roxo
        0xFF6D00, // Laranja
        0x3E2723, // Castanho
        0xF5F5F5, // Branco
        0x0097A7, // Ciano
        0x795548, // Castanho claro
        0x607D8B  // Cinza azulado
    ],
    // Velocidade base dos veículos (unidades por segundo)
    baseVehicleSpeed: 2.5,
    // Intervalo médio entre veículos (em ms) - Ajustado para menos frequente
    vehicleInterval: 12000,
    // Variação do intervalo (±ms)
    vehicleIntervalVariation: 4000,
    // Número médio de veículos iniciais por faixa
    initialVehiclesPerLane: 2
};

// Variável global de nível e pontuação
let currentLevel = 1;
let currentScore = 0;
let highScore = 0;

// Sistema de iluminação
let ambientLight, directionalLight, pointLight;
let lightsEnabled = {
    ambient: true,
    directional: true,
    point: true
};

function setupLights() {
    // Luz ambiente
    ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    // Luz direcional (simula luz do sol)
    directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(5, 10, 5);
    directionalLight.castShadow = true;
    scene.add(directionalLight);

    // Luz pontual (simula uma lâmpada)
    pointLight = new THREE.PointLight(0xffffff, 1, 100);
    pointLight.position.set(0, 10, 0);
    pointLight.castShadow = true;
    scene.add(pointLight);

    // Update UI with initial light status
    updateLightStatusUI();

}

function toggleLight(type) {
    switch(type) {
        case 'ambient':
            lightsEnabled.ambient = !lightsEnabled.ambient;
            ambientLight.visible = lightsEnabled.ambient;
            break;
        case 'directional':
            lightsEnabled.directional = !lightsEnabled.directional;
            directionalLight.visible = lightsEnabled.directional;
            break;
        case 'point':
            lightsEnabled.point = !lightsEnabled.point;
            pointLight.visible = lightsEnabled.point;
            break;
    }
    updateLightStatusUI();
}

function updateLightStatusUI() {
    // Create or update the light status UI
    let lightStatusDiv = document.getElementById('light-status');
    if (!lightStatusDiv) {
        lightStatusDiv = document.createElement('div');
        lightStatusDiv.id = 'light-status';
        lightStatusDiv.style.position = 'absolute';
        lightStatusDiv.style.top = '10px';
        lightStatusDiv.style.right = '10px';
        lightStatusDiv.style.backgroundColor = 'rgba(0, 0, 0, 0.7)';
        lightStatusDiv.style.color = 'white';
        lightStatusDiv.style.padding = '10px';
        lightStatusDiv.style.borderRadius = '5px';
        lightStatusDiv.style.fontFamily = 'Arial, sans-serif';
        document.body.appendChild(lightStatusDiv);
    }

    lightStatusDiv.innerHTML = `
        <div>Luzes:</div>
        <div>1 - Ambiente: ${lightsEnabled.ambient ? 'ON' : 'OFF'}</div>
        <div>2 - Direcional: ${lightsEnabled.directional ? 'ON' : 'OFF'}</div>
        <div>3 - Pontual: ${lightsEnabled.point ? 'ON' : 'OFF'}</div>
    `;
}

// Variáveis principais
let scene, camera, perspectiveCamera, orthographicCamera, activeCamera, renderer;
let grid = [];
let player;
let playerParts = {}; // Para armazenar partes do sapo para animação
let playerPosition = { x: Math.floor(config.gridSize / 2), y: 0 }; // Posição inicial do jogador: meio da linha inferior
let playerDirection = 0; // 0: cima, 1: direita, 2: baixo, 3: esquerda
let targetDirection = 0; // Direção para onde o jogador quer virar
let isAnimating = false; // Flag para controlar a animação
let isRotating = false; // Flag para controlar a rotação
let lastKeyPressed = null; // Para guardar comandos durante a animação
let lastMoveTime = 0; // Rastrear a última vez que o jogador se moveu
let moveDelay = 300; // Tempo mínimo entre movimentos (em milissegundos) - Aumentado para movimento mais lento
let keyStates = {}; // Para rastrear teclas pressionadas
let clock = new THREE.Clock(); // Para atualizar as animações
let obstacleGrid = []; // Matriz para rastrear células com obstáculos

// Variáveis para gerenciamento de veículos
let vehicles = []; // Array para armazenar todos os veículos ativos
let vehicleLanes = []; // Array para armazenar informações sobre cada faixa de trânsito
let lastVehicleTime = []; // Rastreamento do último veículo gerado em cada faixa
let vehicleGroups = []; // Grupos para organizar veículos por faixa
let waterSurfaces = []; // Array para armazenar as superfícies de água

// Variáveis globais para texturas animadas
let waterTextures = []; // Array para armazenar os frames da animação
let currentTextureIndex = 0; // Índice do frame atual
let lastTextureUpdateTime = 0; // Tempo da última atualização de frame
const TEXTURE_FRAME_DURATION = 150; // Duração de cada frame em ms

// Variáveis globais para os troncos no rio
let logGroups = [];        // Grupos para organizar troncos por faixa de rio
let logs = [];             // Array de todos os troncos
let logLanes = [];         // Informações sobre as faixas de troncos
let lastLogTime = [];      // Tempo do último tronco criado por faixa
let playerOnLog = null;    // Referência ao tronco onde o jogador está, se houver

// Configurações dos troncos
const logConfig = {
    interval: 3000,        // Intervalo base entre troncos (ms)
    intervalVariation: 1500, // Variação do intervalo (ms)
    speed: 0.03,           // Velocidade base dos troncos
    speedVariation: 0.015, // Variação da velocidade
    minLength: 1,          // Comprimento mínimo (em células) - Alterado para 1
    maxLength: 5,          // Comprimento máximo (em células) - Alterado para 5
    height: 0.4,           // Altura do tronco
    width: 0.8,            // Largura do tronco (proporção da célula)
    color: 0x8B4513,       // Cor marrom para os troncos
    darkColor: 0x5D2906,   // Cor marrom escuro para detalhes
    minimumGap: 2          // Espaço mínimo entre troncos (em células)
};

// Inicializar as texturas de água animadas (chamado imediatamente)
(function initWaterTextures() {
    // Criar vários frames de textura para animação
    const FRAME_COUNT = 8; // Número de frames na animação
    
    for (let frame = 0; frame < FRAME_COUNT; frame++) {
        // Criar textura procedural de água com variações para cada frame
        waterTextures.push(createWaterTextureFrame(256, frame));
    }
    
    // Configurar cada textura para tiling e repetição
    for (let texture of waterTextures) {
        texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
        texture.repeat.set(2, 1);
    }
})();

// Função para criar um frame da textura de água animada
function createWaterTextureFrame(size = 256, frameIndex = 0) {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext('2d');
    
    // Fundo azul mais escuro e vibrante
    ctx.fillStyle = '#0d47a1';
    ctx.fillRect(0, 0, size, size);
    
    // Adicionar gradiente para dar sensação de profundidade
    const gradient = ctx.createLinearGradient(0, 0, size, size);
    gradient.addColorStop(0, '#0d47a1');
    gradient.addColorStop(0.5, '#1976d2');
    gradient.addColorStop(1, '#0d47a1');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
    
    // Offset para animar as ondas entre frames
    const frameOffset = frameIndex * (Math.PI / 4); // Deslocamento de fase entre frames
    
    // Adicionar linhas de ondas brancas muito visíveis
    ctx.strokeStyle = 'rgba(255,255,255,0.8)';
    ctx.lineWidth = 6;
    
    // Ondas horizontais grandes e contrastantes
    for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        const y = size * (0.2 + 0.15 * i);
        for (let x = 0; x <= size; x += 1) {
            // Usar frameOffset para variar a posição da onda em cada frame
            const wave = Math.sin((x / size) * Math.PI * 3 + i + frameOffset) * 15;
            ctx.lineTo(x, y + wave);
        }
        ctx.stroke();
    }
    
    // Adicionar algumas ondas diagonais com variação por frame
    ctx.strokeStyle = 'rgba(255,255,255,0.6)';
    ctx.lineWidth = 4;
    for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        for (let x = 0; x <= size; x += 1) {
            const y = ((x + i * 60) % size) + (frameIndex * 5); // Deslocamento vertical por frame
            const wave = Math.sin((x / size) * Math.PI * 2 + frameOffset) * 12;
            ctx.lineTo(x, y + wave);
        }
        ctx.stroke();
    }
    
    // Adicionar pontos para simular espuma/reflexos com posições variáveis por frame
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    
    // Usar nossa função seededRandom para gerar posições consistentes por frame
    for (let i = 0; i < 100; i++) {
        // Usar o mesmo conjunto de pontos, mas deslocados ligeiramente em cada frame
        const seed1 = i * 1000 + 1;
        const seed2 = i * 1000 + 2;
        const baseX = seededRandom(seed1) * size;
        const baseY = seededRandom(seed2) * size;
        const angle = frameIndex * (Math.PI / 4); // Rotação por frame
        
        // Aplicar um pequeno deslocamento circular aos pontos
        const offsetX = Math.cos(angle) * (i % 10);
        const offsetY = Math.sin(angle) * (i % 10);
        
        const x = (baseX + offsetX) % size;
        const y = (baseY + offsetY) % size;
        
        const radius = 2 + seededRandom(seed1 + seed2) * 4;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
    }
    
    // Adicionar alguns círculos maiores para simular bolhas
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    for (let i = 0; i < 20; i++) {
        // Bolhas se movem para cima entre frames
        const seed1 = (i + 100) * 1000 + 1;
        const seed2 = (i + 100) * 1000 + 2;
        const x = seededRandom(seed1) * size;
        const y = ((seededRandom(seed2) * size) - (frameIndex * 10)) % size;
        const radius = 5 + seededRandom(seed1 + seed2) * 8;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
    }
    
    return new THREE.CanvasTexture(canvas);
}

function init() {
    console.log("🎮 Inicializando o jogo...");

    try {
        // Criar nova cena
        scene = new THREE.Scene();

        // Escolher cor de fundo aleatória para variedade
        const cores = [0x1a1a40, 0x3b3b98, 0x283c63, 0x111111];
        config.backgroundColor = cores[Math.floor(Math.random() * cores.length)];
        scene.background = new THREE.Color(config.backgroundColor);

        // Adicionar névoa
        scene.fog = new THREE.Fog(config.fogColor, config.fogNear, config.fogFar);
        console.log("🌫️ Cena criada");

        // Câmaras
        const gridSize = config.gridSize;
        perspectiveCamera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
        perspectiveCamera.position.set(0, gridSize * config.cellSize * 0.75, gridSize * config.cellSize * 0.65);
        perspectiveCamera.lookAt(0, 0, 0);

        const aspect = window.innerWidth / window.innerHeight;
        const d = gridSize * config.cellSize * 0.6;
        orthographicCamera = new THREE.OrthographicCamera(
            -d * aspect, d * aspect, d, -d, 0.1, 1000
        );
        orthographicCamera.position.set(0, gridSize * config.cellSize * 0.75, gridSize * config.cellSize * 0.65);
        orthographicCamera.lookAt(0, 0, 0);

        // Ativar câmara inicial
        activeCamera = perspectiveCamera;
        camera = activeCamera;
        console.log("📷 Câmara configurada");

        // Remove canvas anterior se existir
        const oldCanvas = document.querySelector('canvas');
        if (oldCanvas && oldCanvas.parentNode) {
            oldCanvas.parentNode.removeChild(oldCanvas);
            console.log("🧹 Canvas anterior removido");
        }

        // Criar renderer novo
        renderer = new THREE.WebGLRenderer({ antialias: false });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        document.body.appendChild(renderer.domElement);
        console.log("🖼️ Novo renderer adicionado ao DOM");


        // Carregar texturas e continuar
        loadTextures(() => continueInit());

    } catch (error) {
        console.error("❌ Erro durante a inicialização:", error);
        const loadingElement = document.getElementById('loading');
        if (loadingElement) {
            loadingElement.textContent = 'Erro ao carregar o jogo: ' + error.message;
            loadingElement.style.display = 'block';
            loadingElement.style.color = 'red';
        }
    }

    updateLevelPanel(); // Atualiza painel de nível
}

// Texturas
let textures = {};

// Carregar texturas
function loadTextures(callback) {
    const loadingElement = document.getElementById('loading');
    if (loadingElement) {
        loadingElement.textContent = 'Carregando texturas...';
    }

    // Exemplo: textura de água
    textures.water = new THREE.MeshPhongMaterial({
        color: config.waterColor,
        side: THREE.DoubleSide,
        specular: 0x6baed6,
        shininess: 100
    });

    console.log("💧 Textura de água criada");

    // Prosseguir com a criação do mundo
    callback();
}

// Continuação da inicialização
function continueInit() {
    const loadingElement = document.getElementById('loading');
    if (loadingElement) {
        loadingElement.textContent = 'Criando cenário...';
    }

    const debugElement = document.getElementById('debug');
    if (debugElement) {
        debugElement.textContent = "Grid: " + config.gridSize + "x" + config.gridSize +
            " | Posição: " + playerPosition.x + "," + playerPosition.y;
    }

    // Luzes, grelha, jogador
    setupLights();
    createGrid();
    console.log("🧱 Grid e terrenos criados");
    createPlayer();

    // Event listeners (apenas uma vez por cena)
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('keyup', handleKeyUp);
    window.addEventListener('resize', onWindowResize);
    console.log("⌨️ Event listeners adicionados");

    // Instruções
    const controlsElement = document.getElementById('controls');
    if (controlsElement) {
        controlsElement.innerHTML = `
            Controles:<br>
            ↑ ou W: Mover para cima<br>
            ↓ ou S: Mover para baixo<br>
            ← ou A: Mover para esquerda<br>
            → ou D: Mover para direita<br>
            <br>
            <small>Rotação instantânea ao mudar direção</small>
        `;
    }

    // Iniciar animação
    animate();
    console.log("🎞️ Animação iniciada");

    if (loadingElement) {
        loadingElement.style.display = 'none';
    }
}


function resetScene() {
    console.log("🔁 Reset do jogo iniciado");

    // Cancelar animação anterior
    if (animationId) {
        cancelAnimationFrame(animationId);
        animationId = null;
    }

    // Remover listeners antigos
    document.removeEventListener('keydown', handleKeyDown);
    document.removeEventListener('keyup', handleKeyUp);
    window.removeEventListener('resize', onWindowResize);

    // Limpar objetos da cena com segurança
    if (scene) {
        scene.traverse((child) => {
            if (child instanceof THREE.Mesh) {
                if (child.geometry) child.geometry.dispose();
                if (child.material) {
                    if (Array.isArray(child.material)) {
                        child.material.forEach(mat => mat.dispose());
                    } else {
                        child.material.dispose();
                    }
                }
            }
        });

        while (scene.children.length > 0) {
            scene.remove(scene.children[0]);
        }

        scene = null; // Esvazia referência
    }

    // Remover e destruir renderer
    if (renderer) {
        if (renderer.domElement?.parentNode) {
            renderer.domElement.parentNode.removeChild(renderer.domElement);
        }
        renderer.dispose();
        if (renderer.forceContextLoss) renderer.forceContextLoss(); // Liberta contexto WebGL
        renderer.context = null;
        renderer = null;
    }

    // Resetar estado do jogo
    playerPosition = { x: 7, y: 0 };

    // Gerar novo fundo (variação)
    const cores = [0x1a1a40, 0x3b3b98, 0x283c63, 0x111111];
    config.backgroundColor = cores[Math.floor(Math.random() * cores.length)];

    // Recriar tudo
    init();
}

// Criar terreno estendido além da grid
function createExtendedGround() {
    // Tamanho da grid em unidades do mundo
    const gridWorldSize = config.gridSize * config.cellSize;
    const groundSize = config.groundSize; // Tamanho do terreno estendido
    
    // Criar o plano de terreno estendido (usamos a mesma cor da base da grid para continuidade)
    const groundGeometry = new THREE.PlaneGeometry(groundSize, groundSize);
    const groundMaterial = new THREE.MeshPhongMaterial({ 
        color: config.groundColor, 
        side: THREE.DoubleSide,
        shininess: 5
    });
    
    const groundPlane = new THREE.Mesh(groundGeometry, groundMaterial);
    groundPlane.rotation.x = -Math.PI / 2; // Rotacionar para ficar na horizontal
    groundPlane.position.y = -0.03; // Ligeiramente abaixo da grid para evitar z-fighting
    groundPlane.receiveShadow = true; // Receber sombras
    
    scene.add(groundPlane);
}

// Criar terreno estendido com faixas horizontais contínuas
function createExtendedTerrain(terrainRows, halfGrid, cellSize) {
    const groundSize = config.groundSize;
    const gridSize = config.gridSize;
    
    // Para cada linha y do terreno
    for (let y = 0; y < gridSize; y++) {
        // Obter o tipo de terreno para esta linha
        const terrainType = terrainRows[y];
        
        // Selecionar a cor com base no tipo de terreno
        let terrainColor;
        let stripeMaterial;
        
        switch(terrainType) {
            case 0: // WATER
                terrainColor = config.waterExtColor;
                stripeMaterial = new THREE.MeshPhongMaterial({
                    color: terrainColor,
                    side: THREE.DoubleSide,
                    shininess: 100,
                    specular: 0x6baed6
                });
                break;
            case 1: // ROAD
                terrainColor = config.roadColor;
                stripeMaterial = new THREE.MeshPhongMaterial({
                    color: terrainColor,
                    side: THREE.DoubleSide,
                    shininess: 30
                });
                break;
            case 2: // SAFE/GRASS
            default:
                terrainColor = config.grassColor;
                stripeMaterial = new THREE.MeshPhongMaterial({
                    color: terrainColor,
                    side: THREE.DoubleSide,
                    shininess: 5
                });
                break;
        }
        
        // Calcular a posição Z da faixa de terreno
        const zPos = -((y * cellSize) - halfGrid + cellSize / 2);
        
        // Ajustar a altura dependendo do tipo de terreno
        let terrainHeight = -0.02; // Altura padrão para estrada e relva
        
        if (terrainType === 0) { // WATER
            terrainHeight = -0.1; // Água mais baixa
            
            // Adicionar camada de água semi-transparente por cima para reflexo
            const waterSurfaceGeometry = new THREE.PlaneGeometry(groundSize, cellSize * 0.98);
            const waterSurfaceMaterial = new THREE.MeshPhongMaterial({
                color: 0x2389da,     // Azul mais vibrante
                side: THREE.DoubleSide,
                shininess: 120,      // Brilho ajustado
                specular: 0xFFFFFF,
                transparent: true,
                opacity: 0.9,        // Menos transparência para ver melhor a textura
                map: waterTextures[currentTextureIndex],
            });
            
            // Garantir que a textura seja aplicada corretamente
            waterSurfaceMaterial.map = waterTextures[currentTextureIndex].clone();
            waterSurfaceMaterial.map.repeat.set(2, 1);
            waterSurfaceMaterial.map.offset.set(0, 0);
            waterSurfaceMaterial.map.wrapS = waterSurfaceMaterial.map.wrapT = THREE.RepeatWrapping;
            waterSurfaceMaterial.map.needsUpdate = true;
            
            const waterSurface = new THREE.Mesh(waterSurfaceGeometry, waterSurfaceMaterial);
            waterSurface.position.set(0, -0.08, zPos); // Posicionado acima do leito do rio
            waterSurface.rotation.x = -Math.PI / 2;
            waterSurface.receiveShadow = true;
            
            scene.add(waterSurface);
            waterSurfaces.push(waterSurface);
        }
        
        // Criar uma faixa horizontal estendida
        const stripeGeometry = new THREE.PlaneGeometry(groundSize, cellSize);
        const stripe = new THREE.Mesh(stripeGeometry, stripeMaterial);
        stripe.rotation.x = -Math.PI / 2; // Ficar na horizontal
        stripe.position.set(0, terrainHeight, zPos); // Ajustar altura com base no tipo de terreno
        stripe.receiveShadow = true;
        
        scene.add(stripe);
    }
    
    // Adicionar terreno de relva após a última linha da grid (para y > 14)
    const grassAfterGeometry = new THREE.PlaneGeometry(groundSize, groundSize / 2);
    const grassAfterMaterial = new THREE.MeshPhongMaterial({
        color: config.grassColor,
        side: THREE.DoubleSide,
        shininess: 5
    });
    
    const grassAfter = new THREE.Mesh(grassAfterGeometry, grassAfterMaterial);
    grassAfter.rotation.x = -Math.PI / 2;
    
    // Posicionar abaixo do terreno na última linha da grid
    const lastRowZ = -((gridSize * cellSize) - halfGrid);
    grassAfter.position.set(0, -0.02, lastRowZ - groundSize / 4);
    grassAfter.receiveShadow = true;
    
    scene.add(grassAfter);
    
    // Adicionar terreno de relva antes da primeira linha da grid (para y < 0)
    const grassBeforeGeometry = new THREE.PlaneGeometry(groundSize, groundSize / 2);
    const grassBeforeMaterial = new THREE.MeshPhongMaterial({
        color: config.grassColor,
        side: THREE.DoubleSide,
        shininess: 5
    });
    
    const grassBefore = new THREE.Mesh(grassBeforeGeometry, grassBeforeMaterial);
    grassBefore.rotation.x = -Math.PI / 2;
    
    // Posicionar acima do terreno na primeira linha da grid
    const firstRowZ = -((-cellSize) - halfGrid);
    grassBefore.position.set(0, -0.02, firstRowZ + groundSize / 4);
    grassBefore.receiveShadow = true;
    
    scene.add(grassBefore);
}

// Criar a grid
function createGrid() {
    const gridGroup = new THREE.Group();
    const gridSize = config.gridSize;
    const cellSize = config.cellSize;
    const halfGrid = (gridSize * cellSize) / 2;

    // Tipos de terreno
    const terrainTypes = {
        WATER: 0,
        ROAD: 1,
        SAFE: 2
    };

    // Vamos gerar linhas de terreno com regras específicas
    const terrainRows = [];
    
    // Primeiro, definimos as linhas de início e fim como relva (SAFE)
    terrainRows[0] = terrainTypes.SAFE; // Primeira linha (y=0)
    terrainRows[gridSize - 1] = terrainTypes.SAFE; // Última linha (y=14)
    
    // Agora vamos gerar o resto dos terrenos com nossos critérios
    let lastTerrainType = terrainTypes.SAFE; // Começa com relva
    let consecutiveCount = 1; // Contagem de linhas consecutivas do mesmo tipo
    
    for (let y = 1; y < gridSize - 1; y++) {
        let newTerrainType;
        let shouldChangeTerrain = false;
        
        // Verificar se atingimos o limite máximo de linhas consecutivas para cada tipo
        if ((lastTerrainType === terrainTypes.ROAD && consecutiveCount >= 4) ||
            (lastTerrainType === terrainTypes.WATER && consecutiveCount >= 5) ||
            (lastTerrainType === terrainTypes.SAFE && consecutiveCount >= 3)) {
            shouldChangeTerrain = true;
        } else {
            // Probabilidades diferentes de mudar conforme o tipo de terreno
            if (lastTerrainType === terrainTypes.ROAD) {
                // Estrada tem maior probabilidade de continuar (só 20% de chance de mudar)
                shouldChangeTerrain = Math.random() < 0.2;
            } else if (lastTerrainType === terrainTypes.WATER || lastTerrainType === terrainTypes.SAFE) {
                // Água e relva têm probabilidade uniforme para cada quantidade de linhas
                shouldChangeTerrain = Math.random() < 0.5;
            }
        }
        
        if (shouldChangeTerrain) {
            // Precisamos mudar o tipo de terreno
            let possibleTypes = [terrainTypes.WATER, terrainTypes.ROAD, terrainTypes.SAFE];
            
            // Regra importante: Não pode ter rio adjacente a estrada
            if (lastTerrainType === terrainTypes.WATER) {
                // Se o último foi água, não pode ser estrada
                possibleTypes = possibleTypes.filter(type => type !== terrainTypes.ROAD);
            } else if (lastTerrainType === terrainTypes.ROAD) {
                // Se o último foi estrada, não pode ser água
                possibleTypes = possibleTypes.filter(type => type !== terrainTypes.WATER);
            }
            
            // Remover o tipo atual das possibilidades para garantir mudança
            possibleTypes = possibleTypes.filter(type => type !== lastTerrainType);
            
            // Escolher aleatoriamente entre os tipos possíveis
            newTerrainType = possibleTypes[Math.floor(Math.random() * possibleTypes.length)];
            consecutiveCount = 1; // Resetar a contagem
        } else {
            // Mantém o mesmo tipo de terreno
            newTerrainType = lastTerrainType;
            consecutiveCount++;
        }
        
        terrainRows[y] = newTerrainType;
        lastTerrainType = newTerrainType;
    }
    
    // Usando a cor de estrada já definida nas configurações
    
    // Materiais para cada tipo de terreno
    const terrainMaterials = {
        [terrainTypes.WATER]: new THREE.MeshPhongMaterial({ 
            color: config.waterColor, 
            side: THREE.DoubleSide,
            specular: 0x6baed6,
            shininess: 100
        }),
        [terrainTypes.ROAD]: new THREE.MeshPhongMaterial({ 
            color: config.roadColor, 
            side: THREE.DoubleSide,
            shininess: 30 // Aumentando o brilho para parecer asfalto
        }),
        [terrainTypes.SAFE]: new THREE.MeshPhongMaterial({ 
            color: config.safeZoneColor, 
            side: THREE.DoubleSide
        })
    };

    // Criar células da grid para cada tipo de terreno
    for (let x = 0; x < gridSize; x++) {
        grid[x] = [];
        for (let y = 0; y < gridSize; y++) {
            // Selecionar material baseado no tipo de terreno para a linha y
            const terrainType = terrainRows[y];
            
            // Criar um material apropriado para cada célula
            let material;
            
            if (terrainType === terrainTypes.WATER) {
                // Para água, usar o material simples
                material = terrainMaterials[terrainType].clone();
            } else {
                // Para outros tipos, clonar o material base
                material = terrainMaterials[terrainType].clone();
            }
            
            // Criar célula
            const cellGeometry = new THREE.PlaneGeometry(cellSize * 0.98, cellSize * 0.98); // Levemente menor para criar um pequeno espaçamento
            const cell = new THREE.Mesh(cellGeometry, material);
            cell.position.x = (x * cellSize) - halfGrid + cellSize / 2;
            
            // Ajuste da altura para o terreno dependendo do tipo
            let cellHeight = 0; // Altura padrão (para estrada e relva)
            if (terrainType === terrainTypes.WATER) {
                // Água ficará mais baixa que os outros terrenos
                cellHeight = -0.1;
            }
            
            cell.position.y = cellHeight; // Ajustar altura com base no tipo de terreno
            cell.position.z = -((y * cellSize) - halfGrid + cellSize / 2);
            cell.rotation.x = -Math.PI / 2; // Ficar na horizontal
            cell.receiveShadow = true;
            
            // Adicionar à cena e à matriz de grid
            gridGroup.add(cell);
            grid[x][y] = {
                mesh: cell,
                type: terrainType,
                hasLog: false,      // Indica se há um tronco nesta célula
                logRef: null        // Referência ao objeto do tronco, se houver
            };
            
            // Se for água, adicionar efeito de reflexo
            if (terrainType === terrainTypes.WATER) {
                // Adicionar efeito de água com brilho e ondulação sutil
                const waterSurfaceGeometry = new THREE.PlaneGeometry(cellSize * 0.96, cellSize * 0.96);
                const waterSurfaceMaterial = new THREE.MeshPhongMaterial({
                    color: 0x2389da,     // Azul mais vibrante
                    shininess: 120,      // Brilho ajustado
                    specular: 0xFFFFFF,
                    transparent: true,
                    opacity: 0.9,        // Menos transparência para ver melhor a textura
                    map: waterTextures[currentTextureIndex],
                });
                
                // Garantir que a textura seja aplicada corretamente
                waterSurfaceMaterial.map = waterTextures[currentTextureIndex].clone();
                waterSurfaceMaterial.map.repeat.set(1, 1);
                waterSurfaceMaterial.map.offset.set(0, 0);
                waterSurfaceMaterial.map.wrapS = waterSurfaceMaterial.map.wrapT = THREE.RepeatWrapping;
                waterSurfaceMaterial.map.needsUpdate = true;
                
                const waterSurface = new THREE.Mesh(waterSurfaceGeometry, waterSurfaceMaterial);
                waterSurface.position.x = cell.position.x;
                waterSurface.position.y = -0.08; // Ligeiramente acima do leito do rio
                waterSurface.position.z = cell.position.z;
                waterSurface.rotation.x = -Math.PI / 2;
                waterSurface.receiveShadow = true;
                
                // Adicionar à grid
                gridGroup.add(waterSurface);
                waterSurfaces.push(waterSurface);
            }
        }
    }

    // Criar linhas da grid
    const lineMaterial = new THREE.LineBasicMaterial({ color: config.gridLineColor, transparent: true, opacity: 0.5 });
    
    // Não desenhar linhas horizontais e verticais para um visual mais limpo
    // As linhas abaixo estão comentadas para remover a grade visível
    /*
    // Linhas horizontais
    for (let i = 0; i <= gridSize; i++) {
        const lineGeometry = new THREE.BufferGeometry();
        const linePos = (i * cellSize) - halfGrid;
        const vertices = new Float32Array([
            -halfGrid, 0.01, linePos,
            halfGrid, 0.01, linePos
        ]);
        lineGeometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
        const line = new THREE.Line(lineGeometry, lineMaterial);
        gridGroup.add(line);
    }
    
    // Linhas verticais
    for (let i = 0; i <= gridSize; i++) {
        const lineGeometry = new THREE.BufferGeometry();
        const linePos = (i * cellSize) - halfGrid;
        const vertices = new Float32Array([
            linePos, 0.01, -halfGrid,
            linePos, 0.01, halfGrid
        ]);
        lineGeometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
        const line = new THREE.Line(lineGeometry, lineMaterial);
        gridGroup.add(line);
    }
    */

    // Remover também a borda externa para eliminar completamente qualquer indicação visual de grid
    /*
    // Adicionar apenas a borda externa para delimitar a área de jogo
    const borderMaterial = new THREE.LineBasicMaterial({ color: 0xFFFFFF, linewidth: 2 });
    const borderGeometry = new THREE.BufferGeometry();
    const borderVertices = new Float32Array([
        -halfGrid, 0.02, -halfGrid,
        -halfGrid, 0.02, halfGrid,
        halfGrid, 0.02, halfGrid,
        halfGrid, 0.02, -halfGrid,
        -halfGrid, 0.02, -halfGrid
    ]);
    borderGeometry.setAttribute('position', new THREE.BufferAttribute(borderVertices, 3));
    const border = new THREE.Line(borderGeometry, borderMaterial);
    gridGroup.add(border);
    */

    scene.add(gridGroup);
    
    // Adicionar marcações nas estradas
    addRoadMarkings(gridGroup, terrainRows, gridSize, cellSize, halfGrid);
    
    // Criar as faixas de terreno contínuas que se estendem além da grid
    createExtendedTerrain(terrainRows, halfGrid, cellSize);
    
    // Adicionar marcações nas estradas estendidas
    addExtendedRoadMarkings(terrainRows, halfGrid, cellSize);
    
    // Adicionar elementos decorativos nas áreas de relva
    addDecorations(terrainRows, halfGrid, cellSize);
    
    // Inicializar as faixas de trânsito para veículos
    initializeVehicleLanes(terrainRows);
    
    // Criar veículos iniciais nas faixas de trânsito
    createInitialVehicles(terrainRows);
    
    // Inicializar as faixas de troncos nos rios
    initializeLogLanes(terrainRows);
    
    // Criar troncos iniciais
    createInitialLogs();
}

// Inicializar as faixas de veículos
function initializeVehicleLanes(terrainRows) {
    vehicleLanes = [];
    lastVehicleTime = [];
    vehicleGroups = [];
    
    const gridSize = config.gridSize;
    
    // Para cada linha y do terreno
    for (let y = 0; y < gridSize; y++) {
        // Verificar se é uma estrada
        if (terrainRows[y] === 1) { // ROAD
            // Decidir aleatoriamente a direção dos veículos nesta faixa
            // true = da esquerda para a direita, false = da direita para a esquerda
            const direction = Math.random() > 0.5;
            
            // Decidir uma velocidade aleatória para a faixa (variação de ±30%)
            const speedMultiplier = 0.7 + Math.random() * 0.6; // 0.7 a 1.3
            
            // Armazenar informações desta faixa
            vehicleLanes.push({
                laneIndex: y,
                direction: direction,
                speedMultiplier: speedMultiplier
            });
            
            // Inicializar o tempo do último veículo (valor aleatório para escalonar o início)
            lastVehicleTime.push(Date.now() - Math.random() * config.vehicleInterval);
            
            // Criar um grupo para todos os veículos desta faixa
            const laneGroup = new THREE.Group();
            scene.add(laneGroup);
            vehicleGroups.push(laneGroup);
            
            console.log(`Faixa de trânsito #${vehicleLanes.length} inicializada na linha y=${y}, direção: ${direction ? "→" : "←"}, velocidade: ${speedMultiplier.toFixed(2)}x`);
        }
    }
}

// Função para adicionar elementos decorativos na cena
function addDecorations(terrainRows, halfGrid, cellSize) {
    console.log("Adicionando elementos decorativos...");
    const gridSize = config.gridSize;
    
    // Elementos dentro da grid
    addDecorationsInGrid(terrainRows, halfGrid, cellSize);
    
    // Elementos fora da grid (terreno estendido)
    addDecorationsOutsideGrid(terrainRows, halfGrid, cellSize);
}

// Função para adicionar elementos decorativos dentro da grid
function addDecorationsInGrid(terrainRows, halfGrid, cellSize) {
    const gridSize = config.gridSize;
    
    // Inicializar a matriz de obstáculos
    for (let x = 0; x < gridSize; x++) {
        obstacleGrid[x] = [];
        for (let y = 0; y < gridSize; y++) {
            obstacleGrid[x][y] = false; // Inicialmente sem obstáculos
        }
    }
    
    // Percorrer todas as células da grid
    for (let x = 0; x < gridSize; x++) {
        for (let y = 0; y < gridSize; y++) {
            // Verificar se é uma célula de relva (SAFE = 2)
            if (grid[x][y].type === 2) { // SAFE/grass type
                // Decidir se colocamos uma decoração aqui com base na densidade configurada
                if (Math.random() < config.decorationDensity) {
                    // Escolher qual tipo de decoração baseado nas probabilidades configuradas
                    const rand = Math.random();
                    let decorationType;
                    
                    if (rand < config.decorationProbability.tree) {
                        // Decidir entre árvore normal ou pinheiro
                        decorationType = Math.random() < 0.5 ? 'tree' : 'pine';
                    } else if (rand < config.decorationProbability.tree + config.decorationProbability.bush) {
                        decorationType = 'bush';
                    } else if (rand < config.decorationProbability.tree + config.decorationProbability.bush + config.decorationProbability.flower) {
                        decorationType = 'flower';
                    } else {
                        decorationType = 'rock';
                    }
                    
                    // Não colocar nada na posição inicial do jogador
                    if (x === playerPosition.x && y === playerPosition.y) {
                        continue;
                    }
                    
                    // Para árvores, arbustos e rochas, centralizar na célula
                    let offsetX = 0;
                    let offsetZ = 0;
                    
                    // Apenas flores têm posicionamento aleatório dentro da célula
                    if (decorationType === 'flower') {
                        offsetX = (Math.random() - 0.5) * cellSize * 0.6;
                        offsetZ = (Math.random() - 0.5) * cellSize * 0.6;
                    }
                    
                    const posX = (x * cellSize) - halfGrid + cellSize / 2 + offsetX;
                    const posZ = -((y * cellSize) - halfGrid + cellSize / 2) + offsetZ;
                    
                    // Criar o elemento decorativo apropriado
                    let decoration;
                    
                    switch (decorationType) {
                        case 'tree':
                            decoration = createTree();
                            // Marcar célula como tendo obstáculo
                            obstacleGrid[x][y] = true;
                            break;
                        case 'pine':
                            decoration = createPineTree();
                            // Marcar célula como tendo obstáculo
                            obstacleGrid[x][y] = true;
                            break;
                        case 'bush':
                            decoration = createBush();
                            // Marcar célula como tendo obstáculo
                            obstacleGrid[x][y] = true;
                            break;
                        case 'flower':
                            decoration = createFlower();
                            // Flores não são obstáculos
                            break;
                        case 'rock':
                            decoration = createRock();
                            // Marcar célula como tendo obstáculo
                            obstacleGrid[x][y] = true;
                            break;
                    }
                    
                    // Posicionar e adicionar à cena
                    if (decoration) {
                        decoration.position.set(posX, 0, posZ);
                        // Girar aleatoriamente para variedade (exceto para árvores e pinheiros que devem permanecer verticais)
                        if (decorationType !== 'tree' && decorationType !== 'pine') {
                            decoration.rotation.y = Math.random() * Math.PI * 2;
                        }
                        scene.add(decoration);
                    }
                }
            }
        }
    }
}

// Função para adicionar elementos decorativos fora da grid
function addDecorationsOutsideGrid(terrainRows, halfGrid, cellSize) {
    const gridSize = config.gridSize;
    const groundSize = config.groundSize;
    
    // Adicionar elementos espalhados em áreas de relva
    addRandomOutsideElements(terrainRows, halfGrid, cellSize);
    
    // Adicionar barreiras mais dispersas junto à grid
    addLightBarriers(terrainRows, halfGrid, cellSize);
    
    // Adicionar elementos extras mais distantes da grid
    addExtraElements(terrainRows, halfGrid, cellSize);
}

// Função para adicionar elementos aleatórios fora da grid (apenas em áreas de relva)
function addRandomOutsideElements(terrainRows, halfGrid, cellSize) {
    const gridSize = config.gridSize;
    const groundSize = config.groundSize;
    // Número de elementos a adicionar fora da grid
    const numElements = 200; // Aumentado de 150 para 200
    for (let i = 0; i < numElements; i++) {
        // Escolher área (antes ou depois da grid, ou nas laterais)
        let area;
        const areaRand = Math.random();
        if (areaRand < 0.4) {
            area = 2; // Esquerda
        } else if (areaRand < 0.8) {
            area = 3; // Direita
        } else {
            area = 1; // Parte de trás (inferior)
        }
        // Escolher tipo de elemento
        const rand = Math.random();
        let decorationType;
        if (rand < 0.4) {
            decorationType = Math.random() < 0.5 ? 'pine' : 'tree';
        } else if (rand < 0.7) {
            decorationType = 'bush';
        } else if (rand < 0.9) {
            decorationType = 'flower';
        } else {
            decorationType = 'rock';
        }
        let posX, posZ;
        switch (area) {
            case 1:
                posX = (Math.random() * groundSize) - (groundSize / 2);
                posZ = -halfGrid - Math.random() * (groundSize / 2);
                break;
            case 2:
                posX = -halfGrid - Math.random() * (groundSize / 4);
                posZ = (Math.random() * groundSize) - (groundSize / 2);
                break;
            case 3:
                posX = halfGrid + Math.random() * (groundSize / 4);
                posZ = (Math.random() * groundSize) - (groundSize / 2);
                break;
        }
        const minDistance = area === 1 ? 12 : 4;
        if (Math.abs(posX) < halfGrid + minDistance && Math.abs(posZ) < halfGrid + minDistance) {
            continue;
        }
        // Verificar se está em uma área externa que corresponde a relva
        let isGrass = false;
        // Áreas antes da grid (posZ < -halfGrid)
        if (posZ < -halfGrid) {
            isGrass = (terrainRows[0] === 2);
        } else if (posZ > halfGrid) {
            isGrass = (terrainRows[gridSize-1] === 2);
        } else {
            // Áreas laterais - verificar se corresponde a uma linha de relva na grid
            const gridZ = -posZ;
            const normalizedZ = gridZ + halfGrid;
            const gridY = Math.floor(normalizedZ / cellSize);
            if (gridY >= 0 && gridY < gridSize && terrainRows[gridY] === 2) {
                isGrass = true;
            }
        }
        if (!isGrass) {
            continue;
        }
        let decoration;
        switch (decorationType) {
            case 'tree':
                decoration = createTree(false);
                break;
            case 'pine':
                decoration = createPineTree(false);
                break;
            case 'bush':
                decoration = createBush(false);
                break;
            case 'flower':
                decoration = createFlower();
                break;
            case 'rock':
                decoration = createRock(false);
                break;
        }
        if (decoration) {
            decoration.position.set(posX, 0, posZ);
            decoration.rotation.y = Math.random() * Math.PI * 2;
            scene.add(decoration);
        }
    }
}

// Função para adicionar barreiras mais dispersas junto à grid
function addLightBarriers(terrainRows, halfGrid, cellSize) {
    const gridSize = config.gridSize;
    
    // Obter o número de linhas de relva no início e no fim da grid
    // Primeiro e último terreno na grid são sempre relva
    const firstRowZ = -((-cellSize) - halfGrid);
    const lastRowZ = -((gridSize * cellSize) - halfGrid);
    
    // Criar barreiras apenas em linhas correspondentes a relva na grid
    for (let y = 0; y < gridSize; y++) {
        // Verificar se é relva (terrainType == 2)
        if (terrainRows[y] === 2) { // SAFE/GRASS
            // Posição Z da linha atual
            const rowZ = -((y * cellSize) - halfGrid + cellSize / 2);
            
            // Adicionar elementos na borda esquerda - alta densidade (100%)
            addRowBarriers(rowZ, -halfGrid, true, cellSize, 1.0);
            
            // Adicionar elementos na borda direita - alta densidade (100%)
            addRowBarriers(rowZ, halfGrid, false, cellSize, 1.0);
        }
    }
    
    // Adicionar elementos na parte traseira da grid (mais dispersos)
    // A parte traseira começa com relva (última linha é sempre relva)
    for (let x = -halfGrid; x <= halfGrid; x += cellSize * 1.5) {
        // Adicionar em linhas que começam logo após a grid
        for (let z = -halfGrid - cellSize * 10; z >= -halfGrid - cellSize * 10; z -= cellSize * 2) {
            if (Math.random() < 0.6) { // 60% de chance de colocar um elemento
                addBarrierElement(x + (Math.random() - 0.5) * cellSize, z + (Math.random() - 0.5) * cellSize, false);
            }
        }
    }
    
    // Remover elementos na parte frontal para desimpedir visão
    // Adicionar apenas uma linha de barreiras sutis para delimitar a área
    // Adicionar apenas no começo e no fim da grid para não bloquear o meio
    for (let x = -halfGrid; x <= halfGrid; x += cellSize) {
        // Se estiver nas extremidades da grid ou próximo a elas, adicionar barreira
        if (Math.abs(x) > halfGrid - cellSize * 3) {
            // Adicionar barreira a uma distância fixa da grid
            const z = halfGrid + cellSize * 2;
            if (Math.random() < 0.7) { // 70% de chance de colocar um elemento
                addBarrierElement(x + (Math.random() - 0.5) * cellSize, z + (Math.random() - 0.5) * cellSize, false);
            }
        }
    }
}

// Função para adicionar elementos extras mais distantes da grid
function addExtraElements(terrainRows, halfGrid, cellSize) {
    const gridSize = config.gridSize;
    const groundSize = config.groundSize;
    const numExtraElements = 250;
    for (let i = 0; i < numExtraElements; i++) {
        let posX, posZ;
        const minDistFromGrid = halfGrid + cellSize * 15;
        const maxDistFromGrid = groundSize / 2 - cellSize * 5;
        const quadrant = Math.floor(Math.random() * 4);
        const distanceX = minDistFromGrid + Math.random() * (maxDistFromGrid - minDistFromGrid);
        const distanceZ = minDistFromGrid + Math.random() * (maxDistFromGrid - minDistFromGrid);
        switch (quadrant) {
            case 0:
                posX = Math.random() * distanceX;
                posZ = Math.random() * distanceZ;
                break;
            case 1:
                posX = -Math.random() * distanceX;
                posZ = Math.random() * distanceZ;
                break;
            case 2:
                posX = Math.random() * distanceX;
                posZ = -Math.random() * distanceZ;
                break;
            case 3:
                posX = -Math.random() * distanceX;
                posZ = -Math.random() * distanceZ;
                break;
        }
        let isGrass = false;
        if (posZ < -halfGrid) {
            isGrass = (terrainRows[0] === 2);
        } else if (posZ > halfGrid) {
            isGrass = (terrainRows[gridSize-1] === 2);
        } else if ((posX < -halfGrid || posX > halfGrid) && posZ >= -halfGrid && posZ <= halfGrid) {
            const gridZ = -posZ;
            const normalizedZ = gridZ + halfGrid;
            const gridY = Math.floor(normalizedZ / cellSize);
            if (gridY >= 0 && gridY < gridSize && terrainRows[gridY] === 2) {
                isGrass = true;
            }
        }
        if (!isGrass) {
            continue;
        }
        const rand = Math.random();
        let decoration;
        if (rand < 0.35) {
            decoration = createTree(false);
        } else if (rand < 0.65) {
            decoration = createPineTree(false);
        } else if (rand < 0.85) {
            decoration = createBush(false);
        } else if (rand < 0.95) {
            decoration = createFlower();
        } else {
            decoration = createRock(false);
        }
        if (decoration) {
            decoration.position.set(posX, 0, posZ);
            decoration.rotation.y = Math.random() * Math.PI * 2;
            scene.add(decoration);
        }
    }
}

// Função para adicionar elementos de barreira em uma linha junto à grid
function addRowBarriers(rowZ, edgeX, isLeft, cellSize, probability = 0.7) {
    // Posições possíveis para uma linha
    const positions = [];
    
    // Gerar posições para 4-5 elementos adjacentes à grid
    for (let i = 1; i <= 4 + Math.floor(Math.random() * 2); i++) {
        const posX = isLeft ? edgeX - cellSize * i : edgeX + cellSize * i;
        positions.push({
            x: posX + (Math.random() - 0.5) * cellSize * 0.7, // Adicionar variação
            z: rowZ + (Math.random() - 0.5) * cellSize * 0.7  // Adicionar variação
        });
    }
    
    // Adicionar elementos nas posições com probabilidade fornecida
    for (const pos of positions) {
        if (Math.random() < probability) {
            addBarrierElement(pos.x, pos.z, false);
        }
    }
}

// Função helper para adicionar um elemento de barreira
function addBarrierElement(x, z, isLarge) {
    // Escolher aleatoriamente entre árvores, pinheiros, arbustos e rochas
    const rand = Math.random();
    let decoration;
    
    if (rand < 0.3) {
        decoration = createTree(isLarge);
    } else if (rand < 0.6) {
        decoration = createPineTree(isLarge);
    } else if (rand < 0.9) {
        decoration = createBush(isLarge);
    } else {
        decoration = createRock(isLarge);
    }
    
    if (decoration) {
        decoration.position.set(x, 0, z);
        decoration.rotation.y = Math.random() * Math.PI * 2;
        scene.add(decoration);
    }
}

// Função para criar uma árvore
function createTree(isOutsideGrid = false) {
    const treeGroup = new THREE.Group();
    
    const textureLoader = new THREE.TextureLoader();
    const leavesTexture = textureLoader.load('images/oakleaves.jpg');

    // Fator de escala - árvores fora da grid são maiores
    const scaleFactor = isOutsideGrid ? 1.5 + Math.random() * 1.0 : 1.2;
    
    // Variação de altura (entre 0.9 e 1.3 do tamanho base)
    const heightVariation = 0.9 + Math.random() * 0.4;
    
    // Tronco da árvore
    const trunkGeometry = new THREE.CylinderGeometry(0.08, 0.12, 1.0, 8);
    const trunkMaterial = new THREE.MeshPhongMaterial({ 
        color: config.treeColors.trunk,
        shininess: 5
    });
    const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
    trunk.position.y = 0.5;
    trunk.castShadow = true;
    treeGroup.add(trunk);
    
    // Copa da árvore (formato mais irregular para parecer mais natural)
    const leavesGeometry = new THREE.SphereGeometry(0.5, 8, 6);
    leavesGeometry.scale(1, 1.2, 1);

    const leavesMaterial = new THREE.MeshPhongMaterial({ 
        map: leavesTexture,
        color: config.treeColors.leaves,
        shininess: 10
    });
    const leaves = new THREE.Mesh(leavesGeometry, leavesMaterial);
    leaves.position.y = 1.3;
    leaves.castShadow = true;
    treeGroup.add(leaves);
    
    // Adicionar alguns detalhes à copa para torná-la menos uniforme
    for (let i = 0; i < 3; i++) {
        const detailGeometry = new THREE.SphereGeometry(0.4, 8, 6);
        const detail = new THREE.Mesh(detailGeometry, leavesMaterial);
        
        // Posicionar aleatoriamente ao redor da copa principal
        const angle = Math.random() * Math.PI * 2;
        const radius = 0.3;
        detail.position.x = Math.cos(angle) * radius;
        detail.position.z = Math.sin(angle) * radius;
        detail.position.y = 1.3 + (Math.random() * 0.3 - 0.15);
        
        // Escala aleatória para mais variedade
        const scale = 0.7 + Math.random() * 0.6;
        detail.scale.set(scale, scale, scale);
        
        detail.castShadow = true;
        treeGroup.add(detail);
    }
    
    // Aplicar escala ao grupo inteiro, incluindo a variação de altura
    treeGroup.scale.set(scaleFactor, scaleFactor * heightVariation, scaleFactor);
    
    return treeGroup;
}

// Função para criar um pinheiro
function createPineTree(isOutsideGrid = false) {
    const pineGroup = new THREE.Group();

    const textureLoader = new THREE.TextureLoader();
    const pineLeavesTexture = textureLoader.load('images/pineleaves.jpg');
    
    // Fator de escala - pinheiros fora da grid são maiores
    const scaleFactor = isOutsideGrid ? 1.5 + Math.random() * 1.0 : 1.2;
    
    // Variação de altura (entre 0.9 e 1.3 do tamanho base)
    const heightVariation = 0.9 + Math.random() * 0.4;
    
    // Tronco do pinheiro
    const trunkGeometry = new THREE.CylinderGeometry(0.08, 0.12, 1.4, 8);
    const trunkMaterial = new THREE.MeshPhongMaterial({ 
        color: 0x8B4513,  // Marrom para o tronco
        shininess: 5
    });
    const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
    trunk.position.y = 0.7;
    trunk.castShadow = true;
    pineGroup.add(trunk);
    
    // Várias camadas de folhas de pinheiro (cones)
    const pineGreen = 0x2E5A38;  // Verde mais escuro para o pinheiro
    const pineMaterial = new THREE.MeshPhongMaterial({ 
        map: pineLeavesTexture,
        color: pineGreen,
        shininess: 5
    });
    
    // Camadas de folhas (de baixo para cima, cada vez menores)
    const numLayers = 4;
    let currentHeight = 0.7;
    
    for (let i = 0; i < numLayers; i++) {
        const layerSize = 0.8 - (i * 0.15);  // Cada camada é menor que a anterior
        const coneHeight = 0.5;
        
        const coneGeometry = new THREE.ConeGeometry(layerSize, coneHeight, 8);
        const cone = new THREE.Mesh(coneGeometry, pineMaterial);
        
        currentHeight += coneHeight * 0.7;  // Ligeiramente sobreposto
        cone.position.y = currentHeight;
        cone.castShadow = true;
        pineGroup.add(cone);
    }
    
    // Adicionar um topo pontiagudo
    const topConeGeometry = new THREE.ConeGeometry(0.15, 0.5, 8);
    const topCone = new THREE.Mesh(topConeGeometry, pineMaterial);
    topCone.position.y = currentHeight + 0.3;
    topCone.castShadow = true;
    pineGroup.add(topCone);
    
    // Aplicar escala ao grupo inteiro, incluindo a variação de altura
    pineGroup.scale.set(scaleFactor, scaleFactor * heightVariation, scaleFactor);
    
    return pineGroup;
}

// Função para criar um arbusto
function createBush(isOutsideGrid = false) {
    const bushGroup = new THREE.Group();
    
    // Fator de escala - arbustos fora da grid são maiores, mas todos reduzidos em 20%
    const scaleFactor = isOutsideGrid ? 1.2 + Math.random() * 0.6 : 0.95;
    
    // Forma principal do arbusto
    const mainGeometry = new THREE.SphereGeometry(0.35, 8, 6);
    const mainMaterial = new THREE.MeshPhongMaterial({ 
        color: config.bushColors.main,
        shininess: 5
    });
    const mainBush = new THREE.Mesh(mainGeometry, mainMaterial);
    mainBush.position.y = 0.35;
    mainBush.castShadow = true;
    bushGroup.add(mainBush);
    
    // Adicionar algumas formas secundárias para dar volume e irregularidade
    const numDetails = 4 + Math.floor(Math.random() * 3); // 4 a 6 detalhes
    
    for (let i = 0; i < numDetails; i++) {
        const detailGeometry = new THREE.SphereGeometry(0.25 + Math.random() * 0.15, 8, 6);
        // Alternar entre a cor principal e a de destaque para mais textura
        const detailMaterial = new THREE.MeshPhongMaterial({ 
            color: Math.random() > 0.7 ? config.bushColors.highlight : config.bushColors.main,
            shininess: 5
        });
        
        const detail = new THREE.Mesh(detailGeometry, detailMaterial);
        
        // Posicionar aleatoriamente ao redor da forma principal
        const angle = Math.random() * Math.PI * 2;
        const radius = 0.25 + Math.random() * 0.15;
        detail.position.x = Math.cos(angle) * radius;
        detail.position.z = Math.sin(angle) * radius;
        detail.position.y = 0.35 + (Math.random() * 0.2 - 0.1);
        
        detail.castShadow = true;
        bushGroup.add(detail);
    }
    
    // Aplicar escala ao grupo inteiro
    bushGroup.scale.set(scaleFactor, scaleFactor, scaleFactor);
    
    return bushGroup;
}

// Função para criar uma flor (mantendo o tamanho original)
function createFlower() {
    const flowerGroup = new THREE.Group();
    
    // Escolher uma cor aleatória da paleta de flores
    const flowerColor = config.flowerColors[Math.floor(Math.random() * config.flowerColors.length)];
    
    // Caule da flor
    const stemGeometry = new THREE.CylinderGeometry(0.02, 0.02, 0.3, 8);
    const stemMaterial = new THREE.MeshPhongMaterial({ 
        color: 0x2E8B57, // Verde para o caule
        shininess: 5
    });
    const stem = new THREE.Mesh(stemGeometry, stemMaterial);
    stem.position.y = 0.15;
    stem.castShadow = true;
    flowerGroup.add(stem);
    
    // Centro da flor
    const centerGeometry = new THREE.SphereGeometry(0.05, 8, 6);
    const centerMaterial = new THREE.MeshPhongMaterial({ 
        color: 0xFFD700, // Dourado para o centro
        shininess: 10
    });
    const center = new THREE.Mesh(centerGeometry, centerMaterial);
    center.position.y = 0.3;
    center.castShadow = true;
    flowerGroup.add(center);
    
    // Pétalas
    const petalCount = 5 + Math.floor(Math.random() * 3); // 5 a 7 pétalas
    
    for (let i = 0; i < petalCount; i++) {
        const angle = (i / petalCount) * Math.PI * 2;
        
        const petalGeometry = new THREE.SphereGeometry(0.07, 8, 6);
        petalGeometry.scale(1, 0.5, 1);
        
        const petalMaterial = new THREE.MeshPhongMaterial({ 
            color: flowerColor,
            shininess: 30
        });
        
        const petal = new THREE.Mesh(petalGeometry, petalMaterial);
        
        const radius = 0.1;
        petal.position.x = Math.cos(angle) * radius;
        petal.position.z = Math.sin(angle) * radius;
        petal.position.y = 0.3;
        
        // Apontar as pétalas para fora
        petal.lookAt(center.position.x + Math.cos(angle) * 0.5, 
                     0.3, 
                     center.position.z + Math.sin(angle) * 0.5);
        
        petal.castShadow = true;
        flowerGroup.add(petal);
    }
    
    return flowerGroup;
}

// Função para criar uma rocha
function createRock(isOutsideGrid = false) {
    // Criar um grupo para a rocha
    const rockGroup = new THREE.Group();
    
    const textureLoader = new THREE.TextureLoader();
    const rockTexture = textureLoader.load('images/rocktexture.jpg');
   
    // Escolher uma cor aleatória da paleta de rochas expandida
    const rockColors = [
        0x9E9E9E, // Cinza
        0x757575, // Cinza escuro
        0xA7A7A7, // Cinza médio
        0xBEBEBE, // Cinza claro
        0x8D8D8D, // Cinza com tom marrom
        0x7D7D7D, // Cinza azulado
        0x6D6D6D  // Cinza muito escuro
    ];
    
    // Escolher cor aleatória
    const rockBaseColor = rockColors[Math.floor(Math.random() * rockColors.length)];
    
    // Fator de escala - rochas fora da grid são maiores
    const scaleFactor = isOutsideGrid ? 2.2 + Math.random() * 1.0 : 1.8;
    
    // Opções mais sólidas para rochas - usando formas mais angulares com mais segmentos
    let rockMesh;
    
    // Usar predominantemente formas angulares
    if (Math.random() > 0.25) {
        // Opção principal (75% de chance): Rochas angulares usando OctahedronGeometry ou TetrahedronGeometry
        const polyGeometry = Math.random() > 0.5 ?
            new THREE.OctahedronGeometry(0.25 + Math.random() * 0.15, 1) :
            new THREE.TetrahedronGeometry(0.3 + Math.random() * 0.15, 1);
            
        rockMesh = new THREE.Mesh(
            polyGeometry,
            new THREE.MeshStandardMaterial({ 
                color: rockBaseColor,
                roughness: 0.9,
                metalness: 0.1,
                flatShading: true // Com flatShading para faces visíveis e aparência angular
            })
        );
    } else {
        // Opção secundária (25% de chance): Rochas mais cúbicas ou paralelepípedas
        // Usar BoxGeometry com proporções aleatórias para formas irregulares
        const w = 0.3 + Math.random() * 0.2;
        const h = 0.3 + Math.random() * 0.2;
        const d = 0.3 + Math.random() * 0.2;
        
        const boxGeometry = new THREE.BoxGeometry(w, h, d);
        rockMesh = new THREE.Mesh(
            boxGeometry,
            new THREE.MeshStandardMaterial({ 
                map: rockTexture, // Usar textura de rocha
                color: rockBaseColor,
                roughness: 0.9,
                metalness: 0.1,
                flatShading: true
            })
        );
    }
    
    // Aplicar uma leve deformação aleatória para tornar mais natural
    const positionAttribute = rockMesh.geometry.getAttribute('position');
    for (let i = 0; i < positionAttribute.count; i++) {
        const x = positionAttribute.getX(i);
        const y = positionAttribute.getY(i);
        const z = positionAttribute.getZ(i);
        
        // Deformação mais sutil para manter arestas e ângulos
        const deformFactor = 0.03;
        positionAttribute.setX(i, x + (Math.random() - 0.5) * deformFactor);
        positionAttribute.setY(i, y + (Math.random() - 0.5) * deformFactor);
        positionAttribute.setZ(i, z + (Math.random() - 0.5) * deformFactor);
    }
    
    positionAttribute.needsUpdate = true;
    rockMesh.geometry.computeVertexNormals();
    
    // Definir posição e rotação da rocha principal
    rockMesh.position.y = rockMesh.geometry.parameters.radius || 0.2;
    rockMesh.rotation.x = Math.random() * Math.PI;
    rockMesh.rotation.z = Math.random() * Math.PI;
    rockMesh.castShadow = true;
    rockMesh.receiveShadow = true;
    
    rockGroup.add(rockMesh);
    
    // Adicionar pequenas rochas adicionais para mais detalhes (com maior probabilidade)
    if (Math.random() < 0.5) { // Aumentado para 50% de chance
        const smallRockCount = Math.floor(Math.random() * 3) + 1; // 1 a 3 pequenas rochas
        
        for (let i = 0; i < smallRockCount; i++) {
            // Usar formas angulares para os seixos também
            let pebbleGeometry;
            if (Math.random() > 0.5) {
                pebbleGeometry = new THREE.OctahedronGeometry(0.08, 0);
            } else {
                pebbleGeometry = new THREE.TetrahedronGeometry(0.1, 0);
            }
            
            const pebbleMaterial = new THREE.MeshStandardMaterial({
                color: rockBaseColor * (0.9 + Math.random() * 0.2), // Variação de cor
                roughness: 0.9,
                metalness: 0.1,
                flatShading: true
            });
            
            const pebble = new THREE.Mesh(pebbleGeometry, pebbleMaterial);
            
            const angle = Math.random() * Math.PI * 2;
            const dist = 0.25 + Math.random() * 0.1;
            
            pebble.position.set(
                Math.cos(angle) * dist,
                0.1 + Math.random() * 0.05,
                Math.sin(angle) * dist
            );
            
            pebble.scale.set(
                0.3 + Math.random() * 0.3,
                0.3 + Math.random() * 0.2,
                0.3 + Math.random() * 0.3
            );
            
            pebble.rotation.x = Math.random() * Math.PI;
            pebble.rotation.y = Math.random() * Math.PI;
            pebble.rotation.z = Math.random() * Math.PI;
            
            pebble.castShadow = true;
            pebble.receiveShadow = true;
            
            rockGroup.add(pebble);
        }
    }
    
    // Aplicar escala ao grupo inteiro
    rockGroup.scale.set(scaleFactor, scaleFactor, scaleFactor);
    
    return rockGroup;
}

// Criar o jogador (sapo)
function createPlayer() {
    // Criar um grupo para o jogador
    const playerGroup = new THREE.Group();
    
    // Mostrar mensagem de carregamento
    const loadingElement = document.getElementById('loading');
    if (loadingElement) {
        loadingElement.textContent = 'Criando sapo...';
        loadingElement.style.display = 'block';
    }
    
    // Criar o sapo usando geometrias básicas
    createFrog(playerGroup);
    
    // Definir jogador como o grupo completo
    player = playerGroup;
    
    // Posicionar o jogador
    updatePlayerPosition();
    scene.add(player);
    
    // Ocultar mensagem de carregamento
    if (loadingElement) {
        loadingElement.style.display = 'none';
    }
    
    console.log("Sapo criado com sucesso");
}

// Função para criar um sapo cartoon com olhos redondos e "tampa" verde atrás dos olhos (ajuste de posição)
function createFrog(group) {
    playerParts = {};
    // Paleta usando as cores atualizadas do config
    const bodyGreen = new THREE.MeshPhongMaterial({ color: config.mainColor, shininess: 60 });
    const bellyGreen = new THREE.MeshPhongMaterial({ color: config.bellyColor, shininess: 10 });
    const spotGreen = new THREE.MeshPhongMaterial({ color: config.spotColor, shininess: 5 });
    const eyeWhite = new THREE.MeshPhongMaterial({ color: config.eyeOuterColor, shininess: 100 });
    const irisGreen = new THREE.MeshPhongMaterial({ color: config.eyeInnerColor, shininess: 80 });
    const pupilBlack = new THREE.MeshPhongMaterial({ color: config.pupilColor });
    const mouthBrown = new THREE.MeshPhongMaterial({ color: config.mouthColor });

    // Corpo oval, mais arredondado
    const bodyRad = config.cellSize * 0.23;
    const bodyGeo = new THREE.SphereGeometry(bodyRad, 32, 24);
    bodyGeo.scale(1.25, 0.95, 1.0);
    const body = new THREE.Mesh(bodyGeo, bodyGreen);
    body.position.y = bodyRad * 0.95;
    group.add(body);
    playerParts.body = body;

    // Barriga clara, bem visível
    const bellyGeo = new THREE.SphereGeometry(bodyRad * 0.93, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.7);
    bellyGeo.scale(1.05, 0.7, 0.8);
    const belly = new THREE.Mesh(bellyGeo, bellyGreen);
    belly.position.set(0, bodyRad * 0.7, bodyRad * 0.15);
    belly.rotation.x = Math.PI/2.1;
    group.add(belly);

    // Manchas escuras no corpo
    for (let i = 0; i < 5; i++) {
        const spotGeo = new THREE.SphereGeometry(bodyRad * (0.13 + Math.random() * 0.07), 10, 8);
        spotGeo.scale(1.0, 0.3, 1.0);
        const spot = new THREE.Mesh(spotGeo, spotGreen);
        const angle = Math.random() * Math.PI * 2;
        const r = bodyRad * (0.7 + Math.random() * 0.2);
        spot.position.set(Math.cos(angle) * r, bodyRad * (0.7 + Math.random() * 0.2), Math.sin(angle) * r * 0.7);
        group.add(spot);
    }

    // Cabeça arredondada, mais alta
    const headRad = config.cellSize * 0.16;
    const headGeo = new THREE.SphereGeometry(headRad, 24, 20);
    headGeo.scale(1.1, 1.1, 1.0);
    const head = new THREE.Mesh(headGeo, bodyGreen);
    head.position.set(0, bodyRad * 1.25, bodyRad * 0.55);
    group.add(head);
    playerParts.head = head;

    // Olhos redondos (esferas completas)
    const eyeRad = headRad * 0.7;
    const eyeGeo = new THREE.SphereGeometry(eyeRad, 16, 16);
    eyeGeo.scale(1.0, 1.0, 0.5);
    const eyeY = bodyRad * 1.55;
    const eyeZ = bodyRad * 0.95;
    const eyeX = headRad * 0.85;
    const leftEye = new THREE.Mesh(eyeGeo, eyeWhite);
    leftEye.position.set(eyeX, eyeY, eyeZ);
    group.add(leftEye);
    playerParts.leftEye = leftEye;
    // Tampa verde atrás do olho esquerdo (ajustada)
    const leftEyeCapGeo = new THREE.SphereGeometry(eyeRad * 1.01, 16, 16, Math.PI/2, Math.PI, 0, Math.PI);
    leftEyeCapGeo.scale(1.0, 1.0, 0.5);
    const leftEyeCap = new THREE.Mesh(leftEyeCapGeo, bodyGreen);
    // Posicionar levemente "dentro" do olho para não sobrepor a frente
    leftEyeCap.position.set(eyeX - eyeRad * 0.18, eyeY, eyeZ);
    leftEyeCap.rotation.y = Math.PI;
    group.add(leftEyeCap);

    const rightEye = new THREE.Mesh(eyeGeo, eyeWhite);
    rightEye.position.set(-eyeX, eyeY, eyeZ);
    group.add(rightEye);
    playerParts.rightEye = rightEye;
    // Tampa verde atrás do olho direito (ajustada)
    const rightEyeCapGeo = new THREE.SphereGeometry(eyeRad * 1.01, 16, 16, -Math.PI/2, Math.PI, 0, Math.PI);
    rightEyeCapGeo.scale(1.0, 1.0, 0.5);
    const rightEyeCap = new THREE.Mesh(rightEyeCapGeo, bodyGreen);
    rightEyeCap.position.set(-eyeX + eyeRad * 0.18, eyeY, eyeZ);
    rightEyeCap.rotation.y = -Math.PI;
    group.add(rightEyeCap);

    // Íris
    const irisGeo = new THREE.CircleGeometry(eyeRad * 0.55, 16);
    const leftIris = new THREE.Mesh(irisGeo, irisGreen);
    leftIris.position.set(eyeX, eyeY, eyeZ + eyeRad * 0.48);
    leftIris.rotation.x = -Math.PI/2;
    group.add(leftIris);
    const rightIris = new THREE.Mesh(irisGeo, irisGreen);
    rightIris.position.set(-eyeX, eyeY, eyeZ + eyeRad * 0.48);
    rightIris.rotation.x = -Math.PI/2;
    group.add(rightIris);
    // Pupilas
    const pupilGeo = new THREE.CircleGeometry(eyeRad * 0.23, 12);
    const leftPupil = new THREE.Mesh(pupilGeo, pupilBlack);
    leftPupil.position.set(eyeX, eyeY, eyeZ + eyeRad * 0.51);
    leftPupil.rotation.x = -Math.PI/2;
    group.add(leftPupil);
    playerParts.leftPupil = leftPupil;
    const rightPupil = new THREE.Mesh(pupilGeo, pupilBlack);
    rightPupil.position.set(-eyeX, eyeY, eyeZ + eyeRad * 0.51);
    rightPupil.rotation.x = -Math.PI/2;
    group.add(rightPupil);
    playerParts.rightPupil = rightPupil;
    // Pálpebras para animação
    const eyelidGeo = new THREE.SphereGeometry(eyeRad * 1.01, 12, 12, 0, Math.PI);
    eyelidGeo.scale(1.0, 1.0, 0.3);
    const leftEyelid = new THREE.Mesh(eyelidGeo, bodyGreen);
    leftEyelid.position.set(eyeX, eyeY, eyeZ + eyeRad * 0.08);
    leftEyelid.rotation.y = -Math.PI/2;
    leftEyelid.visible = false;
    group.add(leftEyelid);
    playerParts.leftEyelid = leftEyelid;
    const rightEyelid = new THREE.Mesh(eyelidGeo, bodyGreen);
    rightEyelid.position.set(-eyeX, eyeY, eyeZ + eyeRad * 0.08);
    rightEyelid.rotation.y = Math.PI/2;
    rightEyelid.visible = false;
    group.add(rightEyelid);
    playerParts.rightEyelid = rightEyelid;

    // Boca simples
    const mouthGeo = new THREE.PlaneGeometry(headRad * 0.9, headRad * 0.11);
    const mouth = new THREE.Mesh(mouthGeo, mouthBrown);
    mouth.position.set(0, bodyRad * 1.13, bodyRad * 0.95);
    mouth.rotation.x = -Math.PI * 0.13;
    group.add(mouth);

    // Pernas traseiras mais próximas do corpo
    const thighLen = config.cellSize * 0.28;
    const thighGeo = new THREE.CylinderGeometry(bodyRad * 0.19, bodyRad * 0.23, thighLen, 8);
    const backLeftThigh = new THREE.Mesh(thighGeo, bodyGreen);
    backLeftThigh.position.set(bodyRad * 0.85, bodyRad * 0.5, -bodyRad * 0.5);
    backLeftThigh.rotation.x = -Math.PI * 0.35;
    backLeftThigh.rotation.z = -Math.PI * 0.09;
    group.add(backLeftThigh);
    playerParts.backLeftLeg = backLeftThigh;
    const backRightThigh = new THREE.Mesh(thighGeo, bodyGreen);
    backRightThigh.position.set(-bodyRad * 0.85, bodyRad * 0.5, -bodyRad * 0.5);
    backRightThigh.rotation.x = -Math.PI * 0.35;
    backRightThigh.rotation.z = Math.PI * 0.09;
    group.add(backRightThigh);
    playerParts.backRightLeg = backRightThigh; // Garantir que a perna está armazenada corretamente
    // Pés traseiros arredondados
    const footGeo = new THREE.SphereGeometry(bodyRad * 0.32, 8, 8);
    footGeo.scale(1.2, 0.3, 1.3);
    const backLeftFoot = new THREE.Mesh(footGeo, bodyGreen);
    backLeftFoot.position.set(bodyRad * 1.05, 0, -bodyRad * 0.9);
    backLeftFoot.rotation.x = -Math.PI * 0.09;
    group.add(backLeftFoot);
    playerParts.backLeftFoot = backLeftFoot;
    const backRightFoot = new THREE.Mesh(footGeo, bodyGreen);
    backRightFoot.position.set(-bodyRad * 1.05, 0, -bodyRad * 0.9);
    backRightFoot.rotation.x = -Math.PI * 0.09;
    group.add(backRightFoot);
    playerParts.backRightFoot = backRightFoot;

    // Pernas dianteiras completas (antebraço + mão achatada)
    const foreLen = config.cellSize * 0.13;
    const foreGeo = new THREE.CylinderGeometry(bodyRad * 0.11, bodyRad * 0.13, foreLen, 8);
    const frontLeftLeg = new THREE.Mesh(foreGeo, bodyGreen);
    frontLeftLeg.position.set(bodyRad * 0.5, bodyRad * 0.5, bodyRad * 0.7);
    frontLeftLeg.rotation.x = Math.PI * 0.38;
    frontLeftLeg.rotation.z = -Math.PI * 0.08;
    group.add(frontLeftLeg);
    playerParts.frontLeftLeg = frontLeftLeg;
    const frontRightLeg = new THREE.Mesh(foreGeo, bodyGreen);
    frontRightLeg.position.set(-bodyRad * 0.5, bodyRad * 0.5, bodyRad * 0.7);
    frontRightLeg.rotation.x = Math.PI * 0.38;
    frontRightLeg.rotation.z = Math.PI * 0.08;
    group.add(frontRightLeg);
    playerParts.frontRightLeg = frontRightLeg;
    // Mãos achatadas
    const handGeo = new THREE.SphereGeometry(bodyRad * 0.13, 8, 8);
    handGeo.scale(1.3, 0.25, 1.1);
    const leftHand = new THREE.Mesh(handGeo, bodyGreen);
    leftHand.position.set(bodyRad * 0.7, bodyRad * 0.18, bodyRad * 0.85);
    leftHand.rotation.x = Math.PI * 0.12;
    group.add(leftHand);
    const rightHand = new THREE.Mesh(handGeo, bodyGreen);
    rightHand.position.set(-bodyRad * 0.7, bodyRad * 0.18, bodyRad * 0.85);
    rightHand.rotation.x = Math.PI * 0.12;
    group.add(rightHand);
}

// Atualizar a posição do jogador na grid
function updatePlayerPosition(animate = false, jump = false) {
    const gridSize = config.gridSize;
    const cellSize = config.cellSize;
    const halfGrid = (gridSize * cellSize) / 2;
    
    // Calcular posição alvo na grid
    const targetX = (playerPosition.x * cellSize) - halfGrid + cellSize / 2;
    const targetZ = -((playerPosition.y * cellSize) - halfGrid + cellSize / 2);
    const targetY = config.cellSize * 0.15; // Altura normal do jogador
    
    if (isPaused) return;
    // Rotacionar o jogador com base na direção
    let targetRotation = 0;
    switch (playerDirection) {
        case 0: // cima
            targetRotation = Math.PI;
            break;
        case 1: // direita
            targetRotation = Math.PI/2;
            break;
        case 2: // baixo
            targetRotation = 0;
            break;
        case 3: // esquerda
            targetRotation = -Math.PI/2;
            break;
    }
    
    // Se apenas estamos rotacionando (sem saltar)
    if (isRotating && !jump) {
        // Girar o sapo para a nova direção
        rotatePlayer(targetRotation);
        return;
    }
    
    // Se estamos pulando e não tem animação em progresso
    if (animate && !isAnimating && jump) {
        // Executar animação de salto com fase de preparação
        prepareJump(targetX, targetY, targetZ, targetRotation);
    } else if (!isAnimating) {
        // Definir posição diretamente se não estiver animando
        player.position.x = targetX;
        player.position.z = targetZ;
        player.position.y = targetY;
        player.rotation.y = targetRotation;
        
        // Verificar colisões com água imediatamente após atualizar a posição
        checkWaterCollisions();
    }
    
    // Atualizar a mensagem de debug
    const debugElement = document.getElementById('debug');
    if (debugElement) {
        debugElement.textContent = "Grid: " + config.gridSize + "x" + config.gridSize + 
                                 " | Posição: " + playerPosition.x + "," + playerPosition.y;
    }
    // Checagem de vitória
    if (playerPosition.y === config.gridSize - 1) {
        handlePlayerWin();
    }
}

// Função para rotacionar o jogador
function rotatePlayer(targetRotation) {
    if (isPaused) return;
    isRotating = true;
    
    // Calcular a rotação mais curta (evitar girar mais de 180 graus)
    let currentRotation = player.rotation.y;
    let diff = targetRotation - currentRotation;
    
    // Normalizar para intervalo -Pi a Pi para rotação mais curta
    while (diff > Math.PI) diff -= 2 * Math.PI;
    while (diff < -Math.PI) diff += 2 * Math.PI;
    
    // Nova rotação alvo com base no caminho mais curto
    const newTarget = currentRotation + diff;
    
    // Usar rotação padrão
    new TWEEN.Tween(player.rotation)
        .to({ y: newTarget }, config.rotationDuration)
        .easing(TWEEN.Easing.Quadratic.InOut)
        .onComplete(function() {
            isRotating = false;
        })
        .start();
}

// Preparação para o salto (agachar)
function prepareJump(targetX, targetY, targetZ, targetRotation) {
    // Desativar temporariamente qualquer processamento de movimento durante a animação
    isAnimating = true;
    
    // Posição inicial
    const squatPosition = {
        bodyY: playerParts.body.position.y,
        headY: playerParts.head.position.y,
        scaleY: 1,
        scaleX: 1,
        scaleZ: 1,
        backLegRotX: playerParts.backLeftLeg.rotation.x,
        frontLegRotX: playerParts.frontLeftLeg.rotation.x,
        eyeScaleY: 1,
        progress: 0
    };
    
    // Posição agachada
    const squatTarget = {
        bodyY: playerParts.body.position.y - config.cellSize * 0.04, // Agachar um pouco mais
        headY: playerParts.head.position.y - config.cellSize * 0.03,
        scaleY: 0.9, // Comprimir verticalmente
        scaleX: 1.08, // Expandir levemente nas laterais
        scaleZ: 1.12, // Expandir um pouco para frente
        backLegRotX: -Math.PI / 2.5, // Dobrar mais as pernas traseiras
        frontLegRotX: Math.PI / 2.2, // Dobrar mais as pernas dianteiras
        eyeScaleY: 0.85, // Comprimir os olhos um pouco
        progress: 1
    };
    
    // Animar para a posição agachada
    const squatTween = new TWEEN.Tween(squatPosition)
        .to(squatTarget, config.preparationTime)
        .easing(TWEEN.Easing.Quadratic.In) // Easing mais rápido
        .onUpdate(function() {
            // Abaixar e transformar o corpo
            playerParts.body.position.y = squatPosition.bodyY;
            playerParts.body.scale.y = squatPosition.scaleY;
            playerParts.body.scale.x = squatPosition.scaleX;
            playerParts.body.scale.z = squatPosition.scaleZ;
            
            // Abaixar a cabeça
            playerParts.head.position.y = squatPosition.headY;
            
            // Comprimir os olhos levemente ao se preparar para o salto
            if (playerParts.leftEye && playerParts.rightEye) {
                playerParts.leftEye.scale.y = squatPosition.eyeScaleY;
                playerParts.rightEye.scale.y = squatPosition.eyeScaleY;
            }
            
            // Dobrar as pernas mais realisticamente
            playerParts.backLeftLeg.rotation.x = squatPosition.backLegRotX;
            playerParts.backRightLeg.rotation.x = squatPosition.backLegRotX;
            playerParts.frontLeftLeg.rotation.x = squatPosition.frontLegRotX;
            playerParts.frontRightLeg.rotation.x = squatPosition.frontLegRotX;
            
            // Mover os pés traseiros para posição de impulso
            if (playerParts.backLeftFoot && playerParts.backRightFoot) {
                playerParts.backLeftFoot.rotation.x = -Math.PI / 6 - squatPosition.progress * Math.PI / 12;
                playerParts.backRightFoot.rotation.x = -Math.PI / 6 - squatPosition.progress * Math.PI / 12;
            }
            
            // Animar olhos para cima em preparação (mais realista)
            if (playerParts.leftPupil && playerParts.rightPupil) {
                const pupilY = squatPosition.progress * config.cellSize * 0.015;
                playerParts.leftPupil.position.y = pupilY;
                playerParts.rightPupil.position.y = pupilY;
            }
            
            // Animar pálpebras (se existirem)
            if (playerParts.leftEyelid && playerParts.rightEyelid) {
                const eyelidPosition = squatPosition.progress * 0.3;
                playerParts.leftEyelid.position.y = config.cellSize * (0.03 - eyelidPosition);
                playerParts.rightEyelid.position.y = config.cellSize * (0.03 - eyelidPosition);
            }
        })
        .onComplete(function() {
            // Iniciar o salto após a preparação
            animateJump(targetX, targetY, targetZ, targetRotation);
        })
        .start();
}

// Animação de salto
function animateJump(targetX, targetY, targetZ, targetRotation) {
    // Posição inicial
    const startPosition = {
        x: player.position.x,
        y: player.position.y,
        z: player.position.z,
        bodyY: playerParts.body.position.y,
        headY: playerParts.head.position.y,
        bodyScaleY: playerParts.body.scale.y,
        bodyScaleX: playerParts.body.scale.x,
        bodyScaleZ: playerParts.body.scale.z,
        backLegRotX: playerParts.backLeftLeg.rotation.x,
        frontLegRotX: playerParts.frontLeftLeg.rotation.x,
        backFootRotX: playerParts.backLeftFoot ? playerParts.backLeftFoot.rotation.x : 0,
        eyeScaleY: playerParts.leftEye ? playerParts.leftEye.scale.y : 1,
        progress: 0
    };
    
    // Posição final
    const endPosition = {
        x: targetX,
        y: targetY,
        z: targetZ,
        bodyY: config.cellSize * 0.2,     // Posição normal do corpo
        headY: config.cellSize * 0.25,    // Posição normal da cabeça
        bodyScaleY: 1,                    // Escala normal
        bodyScaleX: 1,                    // Escala normal
        bodyScaleZ: 1,                    // Escala normal
        backLegRotX: -Math.PI / 4,        // Rotação normal das pernas
        frontLegRotX: Math.PI / 3,        // Rotação normal das pernas
        backFootRotX: -Math.PI / 6,       // Rotação normal dos pés
        eyeScaleY: 1,                     // Escala normal dos olhos
        progress: 1
    };
    
    // Criar animação de salto (ultra-rápida)
    const jumpTween = new TWEEN.Tween(startPosition)
        .to(endPosition, config.animationDuration)
        .easing(TWEEN.Easing.Quadratic.Out)
        .onUpdate(function() {
            // Atualizar posição do jogador
            player.position.x = startPosition.x;
            player.position.z = startPosition.z;
            
            // Movimento parabólico durante o salto
            const jumpProgress = startPosition.progress;
            const jumpPhase = Math.sin(jumpProgress * Math.PI);
            
            // Altura do salto com pequeno ajuste para parecer mais natural
            player.position.y = targetY + config.jumpHeight * jumpPhase;
            
            // Transformações no corpo durante o salto
            // No início do salto, estica-se verticalmente e comprime lateralmente
            // No meio do salto, volta ao normal
            // No final, comprime-se para absorver o impacto
            const midJumpFactor = Math.sin(jumpProgress * Math.PI);
            const earlyJumpFactor = jumpProgress < 0.3 ? Math.sin(jumpProgress * Math.PI / 0.3) : 0;
            const lateJumpFactor = jumpProgress > 0.7 ? Math.sin((jumpProgress - 0.7) * Math.PI / 0.3) : 0;
            
            // Fase de impulso - corpo estica verticalmente e afina lateralmente
            if (jumpProgress < 0.3) {
                playerParts.body.scale.y = startPosition.bodyScaleY + earlyJumpFactor * 0.15;
                playerParts.body.scale.x = startPosition.bodyScaleX - earlyJumpFactor * 0.08;
                playerParts.body.scale.z = startPosition.bodyScaleZ - earlyJumpFactor * 0.05;
            } 
            // Fase de voo - corpo relaxa
            else if (jumpProgress >= 0.3 && jumpProgress <= 0.7) {
                playerParts.body.scale.y = 1 + midJumpFactor * 0.03;
                playerParts.body.scale.x = 1;
                playerParts.body.scale.z = 1;
            } 
            // Fase de pouso - corpo se prepara para absorver impacto
            else {
                playerParts.body.scale.y = 1 - lateJumpFactor * 0.1;
                playerParts.body.scale.x = 1 + lateJumpFactor * 0.08;
                playerParts.body.scale.z = 1 + lateJumpFactor * 0.05;
            }
            
            // Ajuste da posição do corpo e cabeça
            playerParts.body.position.y = startPosition.bodyY + midJumpFactor * (config.cellSize * 0.03);
            playerParts.head.position.y = startPosition.headY + midJumpFactor * (config.cellSize * 0.03);
            
            // Animação dos olhos - abrem mais durante o salto
            if (playerParts.leftEye && playerParts.rightEye) {
                const eyeScale = 1 + midJumpFactor * 0.1;
                playerParts.leftEye.scale.y = eyeScale;
                playerParts.rightEye.scale.y = eyeScale;
            }
            
            // Animação das pernas - diferentes comportamentos em diferentes fases do salto
            // Fase inicial (impulso)
            if (jumpProgress < 0.3) {
                // Pernas traseiras estendem completamente para dar impulso
                const backLegExtension = startPosition.backLegRotX - (earlyJumpFactor * Math.PI / 2.5);
                playerParts.backLeftLeg.rotation.x = backLegExtension;
                playerParts.backRightLeg.rotation.x = backLegExtension;
                
                // Pernas dianteiras se dobram para cima para aerodinâmica
                const frontLegTuck = startPosition.frontLegRotX + (earlyJumpFactor * Math.PI / 4);
                playerParts.frontLeftLeg.rotation.x = frontLegTuck;
                playerParts.frontRightLeg.rotation.x = frontLegTuck;
            } 
            // Fase média (voo)
            else if (jumpProgress >= 0.3 && jumpProgress <= 0.7) {
                // Pernas traseiras parcialmente dobradas durante o voo
                playerParts.backLeftLeg.rotation.x = -Math.PI / 6;
                playerParts.backRightLeg.rotation.x = -Math.PI / 6;
                
                // Pernas dianteiras estendidas durante o voo
                playerParts.frontLeftLeg.rotation.x = Math.PI / 5;
                playerParts.frontRightLeg.rotation.x = Math.PI / 5;
            } 
            // Fase final (preparação para pouso)
            else {
                // Pernas se preparam para o pouso
                const landingPrep = (jumpProgress - 0.7) / 0.3; // 0 a 1 durante fase final
                
                // Pernas traseiras se estendem para frente para pouso
                playerParts.backLeftLeg.rotation.x = -Math.PI / 6 - (landingPrep * Math.PI / 6);
                playerParts.backRightLeg.rotation.x = -Math.PI / 6 - (landingPrep * Math.PI / 6);
                
                // Pernas dianteiras se estendem para absorver impacto
                playerParts.frontLeftLeg.rotation.x = Math.PI / 5 + (landingPrep * Math.PI / 10);
                playerParts.frontRightLeg.rotation.x = Math.PI / 5 + (landingPrep * Math.PI / 10);
            }
            
            // Animar os pés traseiros durante o salto
            if (playerParts.backLeftFoot && playerParts.backRightFoot) {
                let footAngle;
                
                // Fase de impulso - pés bem estendidos
                if (jumpProgress < 0.3) {
                    footAngle = startPosition.backFootRotX - (earlyJumpFactor * Math.PI / 6);
                } 
                // Fase de voo - pés relaxados
                else if (jumpProgress >= 0.3 && jumpProgress <= 0.7) {
                    footAngle = -Math.PI / 8;
                } 
                // Fase de pouso - pés se preparam
                else {
                    const landingPrep = (jumpProgress - 0.7) / 0.3;
                    footAngle = -Math.PI / 8 - (landingPrep * Math.PI / 12);
                }
                
                playerParts.backLeftFoot.rotation.x = footAngle;
                playerParts.backRightFoot.rotation.x = footAngle;
            }
            
            // Animar pupilas - olham para cima durante o salto, depois para frente/baixo no pouso
            if (playerParts.leftPupil && playerParts.rightPupil) {
                let pupilY;
                
                // Olhar para cima durante a subida
                if (jumpProgress < 0.5) {
                    pupilY = config.cellSize * 0.02;
                } 
                // Olhar para frente/baixo durante a descida
                else {
                    pupilY = config.cellSize * (0.02 - (jumpProgress - 0.5) * 0.04);
                }
                
                playerParts.leftPupil.position.y = pupilY;
                playerParts.rightPupil.position.y = pupilY;
            }
            
            // Animar pálpebras
            if (playerParts.leftEyelid && playerParts.rightEyelid) {
                // Pálpebras sobem completamente durante o salto
                let eyelidY;
                
                // Fase de impulso - pálpebras sobem
                if (jumpProgress < 0.3) {
                    eyelidY = config.cellSize * (0.03 - 0.03 * (jumpProgress / 0.3));
                } 
                // Fase de voo - pálpebras completamente levantadas
                else if (jumpProgress < 0.7) {
                    eyelidY = 0;
                } 
                // Fase de pouso - pálpebras descendo suavemente
                else {
                    eyelidY = config.cellSize * (0.03 * ((jumpProgress - 0.7) / 0.3));
                }
                
                playerParts.leftEyelid.position.y = eyelidY;
                playerParts.rightEyelid.position.y = eyelidY;
            }
        })
        .onComplete(function() {
            // Completar a animação imediatamente
            player.position.x = targetX;
            player.position.y = targetY;
            player.position.z = targetZ;
            
            // Restaurar imediatamente a posição e rotação das partes do corpo
            playerParts.body.position.y = config.cellSize * 0.2;
            playerParts.head.position.y = config.cellSize * 0.25;
            playerParts.body.scale.y = 1;
            playerParts.body.scale.x = 1;
            playerParts.body.scale.z = 1;
            
            // Restaurar a rotação das pernas
            playerParts.backLeftLeg.rotation.x = -Math.PI / 4;
            playerParts.backRightLeg.rotation.x = -Math.PI / 4;
            playerParts.frontLeftLeg.rotation.x = Math.PI / 3;
            playerParts.frontRightLeg.rotation.x = Math.PI / 3;
            
            // Restaurar a rotação dos pés
            if (playerParts.backLeftFoot && playerParts.backRightFoot) {
                playerParts.backLeftFoot.rotation.x = -Math.PI / 6;
                playerParts.backRightFoot.rotation.x = -Math.PI / 6;
            }
            
            // Restaurar escala dos olhos
            if (playerParts.leftEye && playerParts.rightEye) {
                playerParts.leftEye.scale.y = 1;
                playerParts.rightEye.scale.y = 1;
            }
            
            // Restaurar posição das pupilas
            if (playerParts.leftPupil && playerParts.rightPupil) {
                playerParts.leftPupil.position.y = 0;
                playerParts.rightPupil.position.y = 0;
            }
            
            // Restaurar posição das pálpebras
            if (playerParts.leftEyelid && playerParts.rightEyelid) {
                playerParts.leftEyelid.position.y = config.cellSize * 0.03;
                playerParts.rightEyelid.position.y = config.cellSize * 0.03;
            }
            
            // Verificar colisões com água imediatamente após o salto
            checkWaterCollisions();
            
            // Adicionar bounce mais realista para o pouso
            const landBounce = {
                scaleY: 0.92, // Compressão mais acentuada para o pouso
                scaleX: 1.08, // Expansão lateral durante o pouso
                scaleZ: 1.05, // Expansão frontal durante o pouso
                bodyY: config.cellSize * 0.18,
                legRotation: -Math.PI / 3.5, // Pernas mais flexionadas no pouso
                progress: 0
            };
            
            new TWEEN.Tween(landBounce)
                .to({ 
                    scaleY: 1, 
                    scaleX: 1,
                    scaleZ: 1,
                    bodyY: config.cellSize * 0.2,
                    legRotation: -Math.PI / 4,
                    progress: 1
                }, config.landingTime) // Ultra-rápido
                .easing(TWEEN.Easing.Elastic.Out)
                .onUpdate(function() {
                    // Animar o "bounce" do corpo
                    playerParts.body.scale.y = landBounce.scaleY;
                    playerParts.body.scale.x = landBounce.scaleX;
                    playerParts.body.scale.z = landBounce.scaleZ;
                    playerParts.body.position.y = landBounce.bodyY;
                    
                    // Animar as pernas absorvendo o impacto
                    playerParts.backLeftLeg.rotation.x = landBounce.legRotation;
                    playerParts.backRightLeg.rotation.x = landBounce.legRotation;
                    
                    // Animar as pupilas olhando para baixo e depois voltando
                    if (playerParts.leftPupil && playerParts.rightPupil) {
                        const pupilY = -config.cellSize * 0.01 * (1 - landBounce.progress);
                        playerParts.leftPupil.position.y = pupilY;
                        playerParts.rightPupil.position.y = pupilY;
                    }
                })
                .onComplete(function() {
                    isAnimating = false;
                    
                    // Usar um timeout para garantir algum intervalo antes do próximo movimento
                    setTimeout(() => {
                        // Se houver uma tecla pressionada para processar após o timeout de segurança
                        if (lastKeyPressed && keyStates[lastKeyPressed]) {
                            const tempKey = lastKeyPressed;
                            lastKeyPressed = null;
                            
                            // Calcular quanto tempo passou desde o último movimento
                            const timePassedSinceLastMove = Date.now() - lastMoveTime;
                            
                            // Se já passou tempo suficiente, processar o movimento imediatamente
                            if (timePassedSinceLastMove >= moveDelay) {
                                processMovement(tempKey);
                            } else {
                                // Caso contrário, programar o movimento para executar após o tempo restante
                                setTimeout(() => {
                                    if (keyStates[tempKey]) {  // Verificar novamente se ainda está pressionada
                                        processMovement(tempKey);
                                    }
                                }, moveDelay - timePassedSinceLastMove);
                            }
                        }
                    }, 50);
                })
                .start();
        })
        .start();
}

// Controlar o jogador com o teclado
function handleKeyDown(event) {
    const key = event.key.toLowerCase();
    
    // Prevenir comportamento padrão para teclas de seta
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(event.code)) {
        event.preventDefault();
    }

    // Toggle lights with number keys
    switch(event.code) {
        case 'Digit1':
            toggleLight('ambient');
            break;
        case 'Digit2':
            toggleLight('directional');
            break;
        case 'Digit3':
            toggleLight('point');
            break;
    }
    
    // Verificar se a tecla já está registrada como pressionada para evitar disparos repetidos
    if (keyStates[key]) {
        return; // Ignora eventos repetidos da mesma tecla
    }

    // Registrar tecla como pressionada
    keyStates[key] = true;
    
    // Se uma animação está em andamento, armazenar o comando, mas não processá-lo agora
    if (isAnimating) {
        lastKeyPressed = key;
        return;
    }
    
    // Verificar se o tempo desde o último movimento é menor que o atraso permitido
    const now = Date.now();
    if (now - lastMoveTime < moveDelay) {
        // Se for muito cedo para outro movimento, armazenar a tecla para processamento posterior
        lastKeyPressed = key;
        return;
    }
    
    // Agora processamos o movimento
    processMovement(key);
}

// Função para processar o movimento
function processMovement(key) {
    console.log("Processando movimento para tecla:", key);
    
    if (isPaused) return;

    // Posição atual
    let x = playerPosition.x;
    let y = playerPosition.y;
    let moved = false;
    let newDirection = playerDirection;
    
    // Calcular próxima posição baseada na tecla pressionada
    switch (key) {
        case 'arrowup':
        case 'w':
            newDirection = 0; // cima
            // Se já estamos olhando para cima, mover
            if (playerDirection === 0 && !isRotating) {
                const newY = Math.min(y + 1, config.gridSize - 1);
                // Verificar se há obstáculo no destino
                if (newY !== y && (newY >= config.gridSize || !obstacleGrid[x][newY])) {
                    y = newY;
                    moved = true;
                }
            } else if (playerDirection !== 0) {
                // Se a direção mudou, atualizar e permitir movimento imediato
                playerDirection = 0;
                if (isRotating) {
                    // Cancelar rotação anterior
                    TWEEN.removeAll();
                }
                // Rotacionar instantaneamente
                player.rotation.y = getRotationForDirection(0);
                isRotating = false;
                lastMoveTime = Date.now(); // Atualizar o tempo do último movimento
                return;
            }
            break;
        case 'arrowdown':
        case 's':
            newDirection = 2; // baixo
            // Se já estamos olhando para baixo, mover
            if (playerDirection === 2 && !isRotating) {
                const newY = Math.max(y - 1, 0);
                // Verificar se há obstáculo no destino
                if (newY !== y && (newY < 0 || !obstacleGrid[x][newY])) {
                    y = newY;
                    moved = true;
                }
            } else if (playerDirection !== 2) {
                // Se a direção mudou, atualizar e permitir movimento imediato
                playerDirection = 2;
                if (isRotating) {
                    // Cancelar rotação anterior
                    TWEEN.removeAll();
                }
                // Rotacionar instantaneamente
                player.rotation.y = getRotationForDirection(2);
                isRotating = false;
                lastMoveTime = Date.now(); // Atualizar o tempo do último movimento
                return;
            }
            break;
        case 'arrowleft':
        case 'a':
            newDirection = 3; // esquerda
            // Se já estamos olhando para esquerda, mover
            if (playerDirection === 3 && !isRotating) {
                const newX = Math.max(x - 1, 0);
                // Verificar se há obstáculo no destino
                if (newX !== x && (newX < 0 || !obstacleGrid[newX][y])) {
                    x = newX;
                    moved = true;
                }
            } else if (playerDirection !== 3) {
                // Se a direção mudou, atualizar e permitir movimento imediato
                playerDirection = 3;
                if (isRotating) {
                    // Cancelar rotação anterior
                    TWEEN.removeAll();
                }
                // Rotacionar instantaneamente
                player.rotation.y = getRotationForDirection(3);
                isRotating = false;
                lastMoveTime = Date.now(); // Atualizar o tempo do último movimento
                return;
            }
            break;
        case 'arrowright':
        case 'd':
            newDirection = 1; // direita
            // Se já estamos olhando para direita, mover
            if (playerDirection === 1 && !isRotating) {
                const newX = Math.min(x + 1, config.gridSize - 1);
                // Verificar se há obstáculo no destino
                if (newX !== x && (newX >= config.gridSize || !obstacleGrid[newX][y])) {
                    x = newX;
                    moved = true;
                }
            } else if (playerDirection !== 1) {
                // Se a direção mudou, atualizar e permitir movimento imediato
                playerDirection = 1;
                if (isRotating) {
                    // Cancelar rotação anterior
                    TWEEN.removeAll();
                }
                // Rotacionar instantaneamente
                player.rotation.y = getRotationForDirection(1);
                isRotating = false;
                lastMoveTime = Date.now(); // Atualizar o tempo do último movimento
                return;
            }
            break;
    }
    
    // Após determinar a nova posição (x, y) e antes de atualizar a posição do jogador:
    // Verificar se o movimento é válido (não pode mover para água sem tronco)
    if (moved) {
        // Verificar se o destino é água
        if (grid[x][y].type === 0) { // WATER
            // Verificar se há um tronco nesta posição
            if (grid[x][y].hasLog) {
                // Há um tronco, pode mover
                playerPosition.x = x;
                playerPosition.y = y;
                playerOnLog = grid[x][y].logRef; // Associar o jogador ao tronco
                updatePlayerPosition(true, true); // Usar animação de salto
                console.log("Jogador pulou para um tronco:", playerPosition);
            } else {
                // Não há tronco, cai na água
                console.log("Jogador tentou pular na água!");
                
                // Primeiro mover o jogador para a posição da água para mostrar o splash na posição correta
                const tempX = playerPosition.x;
                const tempY = playerPosition.y;
                
                playerPosition.x = x;
                playerPosition.y = y;
                
                // Atualizar posição visual do jogador sem animação
                const gridSize = config.gridSize;
                const cellSize = config.cellSize;
                const halfGrid = (gridSize * cellSize) / 2;
                const targetX = (playerPosition.x * cellSize) - halfGrid + cellSize / 2;
                const targetZ = -((playerPosition.y * cellSize) - halfGrid + cellSize / 2);
                
                // Criar splash na posição correta
                createWaterSplash(targetX, targetZ);
                
                // Resetar o jogador para a posição inicial
                resetPlayerAfterWaterCollision();
                moved = false; // Não permitir o movimento
            }
        } else {
            // Não é água, pode mover normalmente
            playerPosition.x = x;
            playerPosition.y = y;
            playerOnLog = null; // Não está mais em um tronco
            updatePlayerPosition(true, true); // Usar animação de salto
            console.log("Nova posição do jogador:", playerPosition);
        }
        
        lastMoveTime = Date.now(); // Atualizar o tempo do último movimento
    }
}

// Manipulador de evento keyup
function handleKeyUp(event) {
    const key = event.key.toLowerCase();
    keyStates[key] = false;
}

// Função auxiliar para obter a rotação com base na direção
function getRotationForDirection(direction) {
    switch (direction) {
        case 0: return Math.PI;        // cima
        case 1: return Math.PI/2;      // direita
        case 2: return 0;              // baixo
        case 3: return -Math.PI/2;     // esquerda
        default: return Math.PI;       // padrão: cima
    }
}

// Redimensionar a janela
function onWindowResize() {
    activeCamera.aspect = window.innerWidth / window.innerHeight;
    if (activeCamera.isPerspectiveCamera) {
        activeCamera.updateProjectionMatrix();
    } else if (activeCamera.isOrthographicCamera) {
        const aspect = window.innerWidth / window.innerHeight;
        const d = config.gridSize * config.cellSize * 0.6;
        activeCamera.left = -d * aspect;
        activeCamera.right = d * aspect;
        activeCamera.top = d;
        activeCamera.bottom = -d;
        activeCamera.updateProjectionMatrix();
    }
    renderer.setSize(window.innerWidth * 0.75, window.innerHeight * 0.75);
}

// Loop de animação
function animate(time) {
    requestAnimationFrame(animate);
    
    // Atualizar animações Tween
    TWEEN.update(time);
    
    // Atualizar e gerenciar veículos
    updateVehicles();
    
    // Atualizar e gerenciar troncos
    updateLogs();
    
    // Verificar colisões com veículos
    checkVehicleCollisions();
    
    // Verificar continuamente colisões com água (mesmo durante animações)
    // Isso garante que o jogador não fique na água sem um tronco
    if (!isAnimating) {
        checkWaterCollisions();
    }
    
    // Efeito de respiração suave do sapo quando parado
    if (!isAnimating && !isRotating && playerParts.body) {
        const breathCycle = Math.sin(time * 0.0015) * 0.02 + 1; // Respiração mais sutil
        playerParts.body.scale.y = breathCycle;
        playerParts.body.position.y = config.cellSize * 0.2 + Math.sin(time * 0.0015) * 0.005; // Movimento mais sutil
    }
    
    // Atualizar texturas animadas da água
    updateWaterTextures();
    
    // Animação das ondas na superfície da água
    const waterTime = Date.now() * 0.001; // Tempo em segundos
    const waterFlowOffset = waterTime * 0.5; // Offset que aumenta com o tempo
    
    // Animar todas as superfícies de água
    for (const mesh of waterSurfaces) {
        // Animar a textura
        if (mesh.material && mesh.material.map) {
            // Animar o offset da textura para cada superfície
            mesh.material.map.offset.y = (waterFlowOffset * 0.2) % 1; // Movimento mais rápido
            mesh.material.map.needsUpdate = true;
        }
        
        // Animar a geometria
        if (mesh.geometry && mesh.geometry.attributes && mesh.geometry.attributes.position) {
            const pos = mesh.geometry.attributes.position;
            const time = Date.now() * 0.001; // Tempo em segundos
            
            for (let i = 0; i < pos.count; i++) {
                const x = pos.getX(i);
                const z = pos.getZ(i);
                
                // Sistema de ondas simplificado e mais visível
                // Onda principal na direção do fluxo - amplitude maior
                const waveA = Math.sin((z + waterFlowOffset) * 1.5 + time * 0.7) * 0.08;
                
                // Onda secundária perpendicular - mais suave
                const waveB = Math.sin((x) * 2 + time * 0.5) * 0.04;
                
                // Combinar ondas para um efeito mais visível
                const combinedWave = waveA + waveB;
                
                // Definir posição Y com ondulação mais visível
                pos.setY(i, combinedWave - 0.08);
            }
            
            pos.needsUpdate = true;
            mesh.geometry.computeVertexNormals();
        }
    }
    
    renderer.render(scene, activeCamera);
    
    // Verificar se há teclas pressionadas contínuas
    const now = Date.now();
    if (!isAnimating && !isRotating && now - lastMoveTime >= moveDelay) {
        // Checar se alguma tecla de movimento está sendo mantida pressionada
        // Processamos apenas uma tecla por vez, com prioridade definida
        if (keyStates['arrowup'] || keyStates['w']) {
            processMovement('w');
        } else if (keyStates['arrowdown'] || keyStates['s']) {
            processMovement('s');
        } else if (keyStates['arrowleft'] || keyStates['a']) {
            processMovement('a');
        } else if (keyStates['arrowright'] || keyStates['d']) {
            processMovement('d');
        }
    }
}

// Iniciar o jogo
init(); 

// Adicionar uma função para criar marcações nas estradas
function addRoadMarkings(gridGroup, terrainRows, gridSize, cellSize, halfGrid) {
    // Material para linhas brancas da estrada
    const roadLineMaterial = new THREE.MeshPhongMaterial({ color: 0xFFFFFF, shininess: 100 });
    const solidLineMaterial = new THREE.MeshPhongMaterial({ color: 0xFFFFFF, shininess: 100 }); // Branco para linha contínua
    // Dimensões das linhas - linhas maiores que vão de ponta a ponta, mas descontínuas
    const dashLength = cellSize * 0.8;  // Tamanho do traço (maior)
    const dashGap = cellSize * 0.4;     // Tamanho do espaço
    const lineWidth = cellSize * 0.12;  // Largura da linha (aumentada)
    const lineHeight = 0.02;            // Altura da linha
    // Linhas tracejadas entre estradas
    for (let y = 0; y < gridSize - 1; y++) {
        const isRoadCurrent = terrainRows[y] === 1; // 1 = ROAD
        const isRoadNext = terrainRows[y+1] === 1; // 1 = ROAD
        if (isRoadCurrent && isRoadNext) {
            const zPos = -((y * cellSize) - halfGrid + cellSize);
            const totalWidth = gridSize * cellSize;
            const segmentLength = dashLength + dashGap;
            const numDashes = Math.ceil(totalWidth / segmentLength);
            const adjustedDashLength = dashLength * (totalWidth / (numDashes * segmentLength));
            for (let i = 0; i < numDashes; i++) {
                const dashX = -halfGrid + i * segmentLength;
                const dashGeometry = new THREE.BoxGeometry(adjustedDashLength, lineHeight, lineWidth);
                const dash = new THREE.Mesh(dashGeometry, roadLineMaterial);
                dash.position.set(dashX + dashLength/2, 0.01, zPos);
                dash.rotation.x = -Math.PI / 2;
                gridGroup.add(dash);
            }
        }
    }
    // Linhas contínuas na fronteira estrada/relva
    const solidLineWidth = lineWidth * 0.7;
    const borderOffset = cellSize / 5; // Ajustado para 1/5 da célula conforme solicitado
    for (let y = 0; y < gridSize - 1; y++) {
        const isRoad = terrainRows[y] === 1;
        const isGrassNext = terrainRows[y+1] === 2;
        const isGrass = terrainRows[y] === 2;
        const isRoadNext = terrainRows[y+1] === 1;
        // Estrada embaixo, relva em cima
        if (isRoad && isGrassNext) {
            const zPos = -((y * cellSize) - halfGrid + cellSize);
            const solidGeometry = new THREE.BoxGeometry(gridSize * cellSize, lineHeight, solidLineWidth);
            const solidLine = new THREE.Mesh(solidGeometry, solidLineMaterial);
            // Exatamente na borda da relva, com linha totalmente na estrada
            solidLine.position.set(0, 0.021, zPos + borderOffset - solidLineWidth/2);
            solidLine.rotation.x = -Math.PI / 2;
            gridGroup.add(solidLine);
        }
        // Relva embaixo, estrada em cima
        if (isGrass && isRoadNext) {
            const zPos = -((y * cellSize) - halfGrid + cellSize);
            const solidGeometry = new THREE.BoxGeometry(gridSize * cellSize, lineHeight, solidLineWidth);
            const solidLine = new THREE.Mesh(solidGeometry, solidLineMaterial);
            // Exatamente na borda da relva, com linha totalmente na estrada
            solidLine.position.set(0, 0.021, zPos - borderOffset + solidLineWidth/2);
            solidLine.rotation.x = -Math.PI / 2;
            gridGroup.add(solidLine);
        }
    }
}

// Função para adicionar marcações nas estradas estendidas
function addExtendedRoadMarkings(terrainRows, halfGrid, cellSize) {
    const roadLineMaterial = new THREE.MeshPhongMaterial({ color: 0xFFFFFF, shininess: 100 });
    const solidLineMaterial = new THREE.MeshPhongMaterial({ color: 0xFFFFFF, shininess: 100 });
    const dashLength = cellSize * 0.8;
    const dashGap = cellSize * 0.4;
    const lineWidth = cellSize * 0.12;
    const lineHeight = 0.02;
    const groundSize = config.groundSize;
    const gridSize = config.gridSize;
    const segmentLength = dashLength + dashGap;
    for (let y = 0; y < gridSize - 1; y++) {
        const isRoadCurrent = terrainRows[y] === 1;
        const isRoadNext = terrainRows[y+1] === 1;
        if (isRoadCurrent && isRoadNext) {
            const zPos = -((y * cellSize) - halfGrid + cellSize);
            const extensionWidth = (groundSize / 2) - halfGrid;
            const numDashesPerSide = Math.floor(extensionWidth / segmentLength);
            for (let i = 0; i < numDashesPerSide; i++) {
                const dashX = -halfGrid - dashLength - i * segmentLength;
                const dashGeometry = new THREE.BoxGeometry(dashLength, lineHeight, lineWidth);
                const dash = new THREE.Mesh(dashGeometry, roadLineMaterial);
                dash.position.set(dashX - dashGap/2, 0.01, zPos);
                dash.rotation.x = -Math.PI / 2;
                scene.add(dash);
            }
            for (let i = 0; i < numDashesPerSide; i++) {
                const dashX = halfGrid + i * segmentLength;
                const dashGeometry = new THREE.BoxGeometry(dashLength, lineHeight, lineWidth);
                const dash = new THREE.Mesh(dashGeometry, roadLineMaterial);
                dash.position.set(dashX + dashGap/2, 0.01, zPos);
                dash.rotation.x = -Math.PI / 2;
                scene.add(dash);
            }
        }
    }
    // Linhas contínuas nas extensões laterais
    const solidLineWidth = lineWidth * 0.7;
    const borderOffset = cellSize / 5; // Ajustado para 1/5 da célula conforme solicitado
    for (let y = 0; y < gridSize - 1; y++) {
        const isRoad = terrainRows[y] === 1;
        const isGrassNext = terrainRows[y+1] === 2;
        const isGrass = terrainRows[y] === 2;
        const isRoadNext = terrainRows[y+1] === 1;
        const extensionWidth = (groundSize / 2) - halfGrid;
        // Estrada embaixo, relva em cima
        if (isRoad && isGrassNext) {
            const zPos = -((y * cellSize) - halfGrid + cellSize);
            const solidGeometry = new THREE.BoxGeometry(extensionWidth, lineHeight, solidLineWidth);
            // Esquerda
            const solidLineL = new THREE.Mesh(solidGeometry, solidLineMaterial);
            // Exatamente na borda da relva, com linha totalmente na estrada
            solidLineL.position.set(-halfGrid - extensionWidth/2, 0.021, zPos + borderOffset - solidLineWidth/2);
            solidLineL.rotation.x = -Math.PI / 2;
            scene.add(solidLineL);
            // Direita
            const solidLineR = new THREE.Mesh(solidGeometry, solidLineMaterial);
            // Exatamente na borda da relva, com linha totalmente na estrada
            solidLineR.position.set(halfGrid + extensionWidth/2, 0.021, zPos + borderOffset - solidLineWidth/2);
            solidLineR.rotation.x = -Math.PI / 2;
            scene.add(solidLineR);
        }
        // Relva embaixo, estrada em cima
        if (isGrass && isRoadNext) {
            const zPos = -((y * cellSize) - halfGrid + cellSize);
            const solidGeometry = new THREE.BoxGeometry(extensionWidth, lineHeight, solidLineWidth);
            // Esquerda
            const solidLineL = new THREE.Mesh(solidGeometry, solidLineMaterial);
            // Exatamente na borda da relva, com linha totalmente na estrada
            solidLineL.position.set(-halfGrid - extensionWidth/2, 0.021, zPos - borderOffset + solidLineWidth/2);
            solidLineL.rotation.x = -Math.PI / 2;
            scene.add(solidLineL);
            // Direita
            const solidLineR = new THREE.Mesh(solidGeometry, solidLineMaterial);
            // Exatamente na borda da relva, com linha totalmente na estrada
            solidLineR.position.set(halfGrid + extensionWidth/2, 0.021, zPos - borderOffset + solidLineWidth/2);
            solidLineR.rotation.x = -Math.PI / 2;
            scene.add(solidLineR);
        }
    }
}

// Adicionar após a função initializeVehicleLanes

// Função para criar e gerenciar veículos
function updateVehicles() {
    if (isPaused) return;
    const now = Date.now();
    
    // Para cada faixa de trânsito
    for (let i = 0; i < vehicleLanes.length; i++) {
        const lane = vehicleLanes[i];
        
        // Verificar se é hora de criar um novo veículo
        if (now - lastVehicleTime[i] > 
            config.vehicleInterval + (Math.random() * 2 - 1) * config.vehicleIntervalVariation) {
            
            // Tentar criar um novo veículo
            const newVehicle = createVehicle(lane, i);
            
            // Só atualizar o tempo se o veículo foi criado com sucesso
            // Se houver colisão, tentaremos novamente mais cedo (após metade do intervalo)
            if (newVehicle) {
                lastVehicleTime[i] = now;
            } else {
                // Se houve colisão, tentar novamente após um intervalo mais curto
                lastVehicleTime[i] = now - (config.vehicleInterval / 2);
            }
        }
    }
    
    // Atualizar a posição de todos os veículos existentes
    moveVehicles();
    updateVehicleHeadlights(); // <- Adicione esta linha
}

// Função para criar um novo veículo em uma faixa específica
function createVehicle(lane, laneIndex) {
    // Selecionar um tipo de veículo aleatório baseado na probabilidade
    const vehicleType = selectVehicleType();
    
    // Determinar a posição inicial e a direção
    const direction = lane.direction;
    const gridSize = config.gridSize;
    const cellSize = config.cellSize;
    const halfGrid = (gridSize * cellSize) / 2;
    
    // Posição Z baseada na linha da faixa
    const zPos = -((lane.laneIndex * cellSize) - halfGrid + cellSize / 2);
    
    // Posição X baseada na direção (começar muito mais longe da grid)
    let xPos;
    if (direction) {
        // Da esquerda para a direita - começa na esquerda (muito fora da grid)
        xPos = -halfGrid - vehicleType.size * cellSize - cellSize * 10;
    } else {
        // Da direita para a esquerda - começa na direita (muito fora da grid)
        xPos = halfGrid + vehicleType.size * cellSize + cellSize * 10;
    }
    
    // Calcular o comprimento real do veículo
    const vehicleLength = vehicleType.size * cellSize * 0.9; // 90% do tamanho para evitar colisões
    
    // Verificar se há colisão com outros veículos na mesma faixa
    const minimumGap = cellSize * 2; // Espaço mínimo entre veículos
    let hasCollision = false;
    
    for (const existingVehicle of vehicles) {
        // Verificar apenas veículos na mesma faixa
        if (existingVehicle.laneIndex === laneIndex) {
            // Calcular o comprimento do veículo existente
            const existingVehicleLength = existingVehicle.type.size * cellSize * 0.9;
            
            // Verificar se há sobreposição considerando a direção do movimento
            if (direction) { // Esquerda para direita
                const distanceX = existingVehicle.position.x - xPos;
                // Se o veículo estiver próximo e à frente do novo veículo
                if (distanceX > -existingVehicleLength && distanceX < vehicleLength + minimumGap) {
                    hasCollision = true;
                    break;
                }
            } else { // Direita para esquerda
                const distanceX = xPos - existingVehicle.position.x;
                // Se o veículo estiver próximo e à frente do novo veículo
                if (distanceX > -existingVehicleLength && distanceX < vehicleLength + minimumGap) {
                    hasCollision = true;
                    break;
                }
            }
        }
    }
    
    // Se houver colisão, não criar o veículo
    if (hasCollision) {
        return null;
    }
    
    // Criar o modelo 3D do veículo
    const vehicle = createVehicleModel(vehicleType);
    
    // Configurar a posição e a rotação do veículo
    // Altura ajustada para que o veículo fique exatamente sobre a estrada
    vehicle.position.set(xPos, vehicleType.height * cellSize / 2, zPos);
    
    // Rotacionar com base na direção
    if (!direction) {
        vehicle.rotation.y = Math.PI;
    }
    
    // Adicionar o veículo ao grupo da faixa apropriada
    vehicleGroups[laneIndex].add(vehicle);
    
    // Armazenar informações do veículo para atualização
    vehicles.push({
        mesh: vehicle,
        lane: lane,
        laneIndex: laneIndex,
        type: vehicleType,
        position: { x: xPos, z: zPos },
        direction: direction,
        speed: config.baseVehicleSpeed * lane.speedMultiplier
    });
    
    return vehicle;
}

// Função para selecionar um tipo de veículo com base nas probabilidades
function selectVehicleType() {
    // Calcular o total de probabilidades
    let totalProbability = 0;
    for (const type of config.vehicleTypes) {
        totalProbability += type.probability;
    }
    
    // Gerar um número aleatório entre 0 e o total de probabilidades
    const random = Math.random() * totalProbability;
    
    // Selecionar o tipo com base no valor aleatório
    let cumulativeProbability = 0;
    for (const type of config.vehicleTypes) {
        cumulativeProbability += type.probability;
        if (random <= cumulativeProbability) {
            return type;
        }
    }
    
    // Fallback para o primeiro tipo (não deve acontecer normalmente)
    return config.vehicleTypes[0];
}

// Função para mover todos os veículos ativos
function moveVehicles() {
    const gridSize = config.gridSize;
    const cellSize = config.cellSize;
    const halfGrid = (gridSize * cellSize) / 2;
    const deltaTime = clock.getDelta(); // Tempo desde o último frame
    
    // Para cada veículo ativo
    for (let i = vehicles.length - 1; i >= 0; i--) {
        const vehicle = vehicles[i];
        
        // Calcular o deslocamento com base na velocidade e no tempo
        const displacement = vehicle.speed * deltaTime;
        
        // Atualizar a posição baseada na direção
        if (vehicle.direction) {
            // Da esquerda para a direita
            vehicle.position.x += displacement;
            vehicle.mesh.position.x += displacement;
        } else {
            // Da direita para a esquerda
            vehicle.position.x -= displacement;
            vehicle.mesh.position.x -= displacement;
        }
        
        // Verificar se o veículo saiu completamente da grid (com margem extra muito maior)
        const vehicleLength = vehicle.type.size * cellSize;
        const safeRemovalDistance = cellSize * 15; // Distância muito maior para garantir que está bem fora da visão
        
        if ((vehicle.direction && vehicle.position.x > halfGrid + vehicleLength + safeRemovalDistance) ||
            (!vehicle.direction && vehicle.position.x < -halfGrid - vehicleLength - safeRemovalDistance)) {
            
            // Remover o veículo
            vehicleGroups[vehicle.laneIndex].remove(vehicle.mesh);
            // Liberar recursos
            if (vehicle.mesh.geometry) {
                vehicle.mesh.geometry.dispose();
            }
            if (vehicle.mesh.material) {
                if (Array.isArray(vehicle.mesh.material)) {
                    vehicle.mesh.material.forEach(material => material.dispose());
                } else {
                    vehicle.mesh.material.dispose();
                }
            }
            // Remover do array
            vehicles.splice(i, 1);
        }
    }
}

// Função para criar modelo 3D de veículo
function createVehicleModel(vehicleType) {
    const vehicleGroup = new THREE.Group();
    const cellSize = config.cellSize;
    
    // Selecionar uma cor aleatória da paleta de veículos
    const carColor = config.vehicleColors[Math.floor(Math.random() * config.vehicleColors.length)];
    
    // Material principal do veículo
    const mainMaterial = new THREE.MeshPhongMaterial({
        color: carColor,
        shininess: 80,
        specular: 0x333333
    });
    
    // Material para detalhes (janelas, parachoque, etc)
    const detailMaterial = new THREE.MeshPhongMaterial({
        color: 0x222222,
        shininess: 90,
        specular: 0x666666
    });
    
    // Material para luzes
    const lightMaterial = new THREE.MeshPhongMaterial({
        color: 0xFFFFFF,
        shininess: 100,
        specular: 0xFFFFFF,
        emissive: 0xAAAAAA
    });
    
    // Material para detalhes de metal
    const metalMaterial = new THREE.MeshPhongMaterial({
        color: 0xCCCCCC,
        shininess: 100,
        specular: 0xFFFFFF
    });
    
    // Dimensões base em relação ao tamanho da célula
    // Largura ajustada para 80% da célula
    const baseWidth = cellSize * 0.8; // 80% da largura da célula
    const baseLength = vehicleType.size * cellSize * 0.9;
    const baseHeight = vehicleType.height * cellSize;
    
    // Criar diferentes tipos de veículos baseados no nome
    switch(vehicleType.name) {
        case 'CarroCitadino':
            createCityCar(vehicleGroup, baseWidth, baseLength, baseHeight, mainMaterial, detailMaterial, lightMaterial);
            break;
        case 'CarroComum':
            createRegularCar(vehicleGroup, baseWidth, baseLength, baseHeight, mainMaterial, detailMaterial, lightMaterial);
            break;
        case 'CarroDesportivo':
            createSportsCar(vehicleGroup, baseWidth, baseLength, baseHeight, mainMaterial, detailMaterial, lightMaterial);
            break;
        case 'Jeep':
            createJeep(vehicleGroup, baseWidth, baseLength, baseHeight, mainMaterial, detailMaterial, lightMaterial);
            break;
        case 'CarrinhaPassageiros':
            createPassengerVan(vehicleGroup, baseWidth, baseLength, baseHeight, mainMaterial, detailMaterial, lightMaterial);
            break;
        case 'CarrinhaMercadorias':
            createCargoVan(vehicleGroup, baseWidth, baseLength, baseHeight, mainMaterial, detailMaterial, lightMaterial);
            break;
        case 'Camiao':
            createTruck(vehicleGroup, baseWidth, baseLength, baseHeight, mainMaterial, detailMaterial, lightMaterial, metalMaterial);
            break;
        case 'Autocarro':
            createBus(vehicleGroup, baseWidth, baseLength, baseHeight, mainMaterial, detailMaterial, lightMaterial);
            break;
        default:
            // Carro básico (fallback)
            createRegularCar(vehicleGroup, baseWidth, baseLength, baseHeight, mainMaterial, detailMaterial, lightMaterial);
    }
    
    // Adicionar rodas (comum a todos os veículos)
    addWheels(vehicleGroup, vehicleType, baseWidth, baseLength, baseHeight);
    
    // Adicionar sombras
    vehicleGroup.traverse(function(object) {
        if (object.isMesh) {
            object.castShadow = true;
            object.receiveShadow = true;
        }
    });
    
    // No final da função createVehicleModel, antes de retornar vehicleGroup:
    // Adicionar faróis reais (SpotLight) na frente do veículo
    const headlightDistance = baseLength * 2.2;
    const headlightAngle = Math.PI / 7;
    const headlightIntensity = 2.2;
    const headlightY = baseHeight * 0.45;
    const headlightZ = baseWidth * 0.25;

    // Esquerdo
    const leftSpot = new THREE.SpotLight(0xffffff, headlightIntensity, headlightDistance, headlightAngle, 0.4, 1.2);
    leftSpot.position.set(baseLength * 0.5, headlightY, headlightZ);
    leftSpot.target.position.set(baseLength * 0.5 + headlightDistance, headlightY - 0.2, headlightZ);
    vehicleGroup.add(leftSpot);
    vehicleGroup.add(leftSpot.target);
    leftSpot.castShadow = false;

    // Direito
    const rightSpot = new THREE.SpotLight(0xffffff, headlightIntensity, headlightDistance, headlightAngle, 0.4, 1.2);
    rightSpot.position.set(baseLength * 0.5, headlightY, -headlightZ);
    rightSpot.target.position.set(baseLength * 0.5 + headlightDistance, headlightY - 0.2, -headlightZ);
    vehicleGroup.add(rightSpot);
    vehicleGroup.add(rightSpot.target);
    rightSpot.castShadow = false;
    
    return vehicleGroup;
}

// Função para adicionar rodas a um veículo
function addWheels(vehicleGroup, vehicleType, width, length, height) {
    const wheelMaterial = new THREE.MeshPhongMaterial({
        color: 0x111111,
        shininess: 30
    });
    
    const wheelSize = height * 0.4;
    const wheelThickness = width * 0.15;
    
    // Posições das rodas dependem do tipo/tamanho do veículo
    const wheelPositions = [];
    
    // Calcular as posições das rodas com base no tamanho do veículo
    if (vehicleType.size <= 2) {
        // Veículos pequenos - 4 rodas
        const xOffset = length * 0.35;
        const yOffset = height * 0.25;
        const zOffset = width * 0.4;
        
        wheelPositions.push(
            { x: -xOffset, y: yOffset, z: -zOffset }, // Traseira esquerda
            { x: -xOffset, y: yOffset, z: zOffset },  // Traseira direita
            { x: xOffset, y: yOffset, z: -zOffset },  // Dianteira esquerda
            { x: xOffset, y: yOffset, z: zOffset }    // Dianteira direita
        );
    } else if (vehicleType.size <= 3) {
        // Veículos médios - 4 rodas
        const xOffset = length * 0.4;
        const yOffset = height * 0.25;
        const zOffset = width * 0.42;
        
        wheelPositions.push(
            { x: -xOffset, y: yOffset, z: -zOffset }, // Traseira esquerda
            { x: -xOffset, y: yOffset, z: zOffset },  // Traseira direita
            { x: xOffset, y: yOffset, z: -zOffset },  // Dianteira esquerda
            { x: xOffset, y: yOffset, z: zOffset }    // Dianteira direita
        );
    } else {
        // Veículos grandes - 6 rodas ou mais
        const rearXOffset = length * 0.35;
        const frontXOffset = length * 0.4;
        const middleXOffset = length * 0.1;
        const yOffset = height * 0.25;
        const zOffset = width * 0.45;
        
        wheelPositions.push(
            { x: -rearXOffset, y: yOffset, z: -zOffset }, // Traseira esquerda
            { x: -rearXOffset, y: yOffset, z: zOffset },  // Traseira direita
            { x: -middleXOffset, y: yOffset, z: -zOffset }, // Meio esquerda
            { x: -middleXOffset, y: yOffset, z: zOffset },  // Meio direita
            { x: frontXOffset, y: yOffset, z: -zOffset },  // Dianteira esquerda
            { x: frontXOffset, y: yOffset, z: zOffset }    // Dianteira direita
        );
    }
    
    // Criar as rodas
    for (const pos of wheelPositions) {
        const wheelGeometry = new THREE.CylinderGeometry(wheelSize, wheelSize, wheelThickness, 8);
        wheelGeometry.rotateX(Math.PI / 2); // Girar para ficar na orientação correta
        
        const wheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
        wheel.position.set(pos.x, pos.y, pos.z);
        
        vehicleGroup.add(wheel);
    }
}

// Funções para criar modelos específicos de veículos

// Carro Citadino (compacto)
function createCityCar(group, width, length, height, mainMaterial, detailMaterial, lightMaterial) {
    // Corpo principal (mais arredondado)
    const bodyGeometry = new THREE.BoxGeometry(length, height * 0.6, width);
    // Arredondar ligeiramente as bordas
    bodyGeometry.translate(0, height * 0.3, 0);
    const body = new THREE.Mesh(bodyGeometry, mainMaterial);
    group.add(body);

    // Teto (mais arredondado e curto)
    const roofGeometry = new THREE.BoxGeometry(length * 0.6, height * 0.4, width * 0.8);
    // Suavizar as bordas do teto
    roofGeometry.translate(length * 0.05, height * 0.7, 0);
    const roof = new THREE.Mesh(roofGeometry, mainMaterial);
    group.add(roof);

    // Criar conexão entre o corpo e o teto (forma mais contínua)
    const connectionGeometry = new THREE.BoxGeometry(length * 0.61, height * 0.1, width * 0.79);
    connectionGeometry.translate(length * 0.05, height * 0.5, 0);
    const connection = new THREE.Mesh(connectionGeometry, mainMaterial);
    group.add(connection);

    // Janelas
    const windowGeometry = new THREE.BoxGeometry(length * 0.6, height * 0.25, width * 0.82);
    const windows = new THREE.Mesh(windowGeometry, detailMaterial);
    windows.position.y = height * 0.625;
    windows.position.x = length * 0.05;
    group.add(windows);
    
    // Para-brisa dianteiro (inclinado)
    const windshieldGeometry = new THREE.BoxGeometry(length * 0.1, height * 0.3, width * 0.78);
    const windshield = new THREE.Mesh(windshieldGeometry, detailMaterial);
    windshield.position.y = height * 0.55;
    windshield.position.x = length * 0.35;
    windshield.rotation.x = Math.PI * 0.1;
    group.add(windshield);
    
    // Para-brisa traseiro (inclinado)
    const rearWindowGeometry = new THREE.BoxGeometry(length * 0.1, height * 0.3, width * 0.78);
    const rearWindow = new THREE.Mesh(rearWindowGeometry, detailMaterial);
    rearWindow.position.y = height * 0.55;
    rearWindow.position.x = -length * 0.25;
    rearWindow.rotation.x = -Math.PI * 0.1;
    group.add(rearWindow);

    // Para-choques
    const bumperGeometry = new THREE.BoxGeometry(length * 0.1, height * 0.15, width * 0.9);
    
    const frontBumper = new THREE.Mesh(bumperGeometry, detailMaterial);
    frontBumper.position.x = length * 0.45;
    frontBumper.position.y = height * 0.15;
    group.add(frontBumper);
    
    const rearBumper = new THREE.Mesh(bumperGeometry, detailMaterial);
    rearBumper.position.x = -length * 0.45;
    rearBumper.position.y = height * 0.15;
    group.add(rearBumper);

    // Faróis (mais detalhados)
    const headlightGeometry = new THREE.BoxGeometry(length * 0.05, height * 0.1, width * 0.15);
    
    const leftHeadlight = new THREE.Mesh(headlightGeometry, lightMaterial);
    leftHeadlight.position.x = length * 0.48;
    leftHeadlight.position.y = height * 0.3;
    leftHeadlight.position.z = width * 0.3;
    group.add(leftHeadlight);
    
    const rightHeadlight = new THREE.Mesh(headlightGeometry, lightMaterial);
    rightHeadlight.position.x = length * 0.48;
    rightHeadlight.position.y = height * 0.3;
    rightHeadlight.position.z = -width * 0.3;
    group.add(rightHeadlight);
    
    // Luzes traseiras
    const taillightGeometry = new THREE.BoxGeometry(length * 0.03, height * 0.08, width * 0.15);
    const taillightMaterial = new THREE.MeshPhongMaterial({
        color: 0xff0000,
        emissive: 0x990000,
        shininess: 100
    });
    
    const leftTaillight = new THREE.Mesh(taillightGeometry, taillightMaterial);
    leftTaillight.position.x = -length * 0.48;
    leftTaillight.position.y = height * 0.3;
    leftTaillight.position.z = width * 0.3;
    group.add(leftTaillight);
    
    const rightTaillight = new THREE.Mesh(taillightGeometry, taillightMaterial);
    rightTaillight.position.x = -length * 0.48;
    rightTaillight.position.y = height * 0.3;
    rightTaillight.position.z = -width * 0.3;
    group.add(rightTaillight);
    
    // Grelha frontal
    const grillGeometry = new THREE.BoxGeometry(length * 0.02, height * 0.15, width * 0.4);
    const grill = new THREE.Mesh(grillGeometry, detailMaterial);
    grill.position.x = length * 0.49;
    grill.position.y = height * 0.18;
    group.add(grill);
}

// Carro Comum
function createRegularCar(group, width, length, height, mainMaterial, detailMaterial, lightMaterial) {
    // Corpo principal
    const bodyGeometry = new THREE.BoxGeometry(length, height * 0.45, width);
    const body = new THREE.Mesh(bodyGeometry, mainMaterial);
    body.position.y = height * 0.225;
    group.add(body);

    // Teto
    const roofGeometry = new THREE.BoxGeometry(length * 0.6, height * 0.3, width * 0.8);
    const roof = new THREE.Mesh(roofGeometry, mainMaterial);
    roof.position.y = height * 0.6;
    group.add(roof);

    // Janelas
    const windowGeometry = new THREE.BoxGeometry(length * 0.62, height * 0.25, width * 0.82);
    const windows = new THREE.Mesh(windowGeometry, detailMaterial);
    windows.position.y = height * 0.525;
    group.add(windows);

    // Para-choques
    const bumperGeometry = new THREE.BoxGeometry(length * 0.15, height * 0.15, width * 0.95);
    
    const frontBumper = new THREE.Mesh(bumperGeometry, detailMaterial);
    frontBumper.position.x = length * 0.425;
    frontBumper.position.y = height * 0.15;
    group.add(frontBumper);
    
    const rearBumper = new THREE.Mesh(bumperGeometry, detailMaterial);
    rearBumper.position.x = -length * 0.425;
    rearBumper.position.y = height * 0.15;
    group.add(rearBumper);

    // Faróis
    const headlightGeometry = new THREE.BoxGeometry(length * 0.05, height * 0.1, width * 0.15);
    
    const leftHeadlight = new THREE.Mesh(headlightGeometry, lightMaterial);
    leftHeadlight.position.x = length * 0.48;
    leftHeadlight.position.y = height * 0.25;
    leftHeadlight.position.z = width * 0.35;
    group.add(leftHeadlight);
    
    const rightHeadlight = new THREE.Mesh(headlightGeometry, lightMaterial);
    rightHeadlight.position.x = length * 0.48;
    rightHeadlight.position.y = height * 0.25;
    rightHeadlight.position.z = -width * 0.35;
    group.add(rightHeadlight);
}

// Carro Desportivo
function createSportsCar(group, width, length, height, mainMaterial, detailMaterial, lightMaterial) {
    // Corpo principal (mais baixo e aerodinâmico)
    const bodyGeometry = new THREE.BoxGeometry(length, height * 0.4, width);
    bodyGeometry.translate(0, height * 0.2, 0);
    const body = new THREE.Mesh(bodyGeometry, mainMaterial);
    group.add(body);

    // Teto (baixo e inclinado)
    const roofGeometry = new THREE.BoxGeometry(length * 0.5, height * 0.2, width * 0.75);
    roofGeometry.translate(length * 0.05, height * 0.5, 0);
    const roof = new THREE.Mesh(roofGeometry, mainMaterial);
    group.add(roof);

    // Capô frontal aerodinâmico
    const hoodGeometry = new THREE.BoxGeometry(length * 0.35, height * 0.05, width * 0.85);
    hoodGeometry.translate(length * 0.3, height * 0.35, 0);
    // Inclinar o capô
    const hood = new THREE.Mesh(hoodGeometry, mainMaterial);
    hood.rotation.x = -Math.PI * 0.03;
    group.add(hood);

    // Capô traseiro/porta-malas
    const trunkGeometry = new THREE.BoxGeometry(length * 0.2, height * 0.06, width * 0.85);
    trunkGeometry.translate(-length * 0.35, height * 0.35, 0);
    const trunk = new THREE.Mesh(trunkGeometry, mainMaterial);
    trunk.rotation.x = Math.PI * 0.03;
    group.add(trunk);

    // Janelas
    const windowGeometry = new THREE.BoxGeometry(length * 0.5, height * 0.18, width * 0.77);
    windowGeometry.translate(length * 0.05, height * 0.5, 0);
    const windows = new THREE.Mesh(windowGeometry, detailMaterial);
    group.add(windows);

    // Para-brisa dianteiro (bem inclinado)
    const windshieldGeometry = new THREE.BoxGeometry(length * 0.15, height * 0.25, width * 0.75);
    const windshield = new THREE.Mesh(windshieldGeometry, detailMaterial);
    windshield.position.y = height * 0.47;
    windshield.position.x = length * 0.25;
    windshield.rotation.x = Math.PI * 0.15;
    group.add(windshield);
    
    // Para-brisa traseiro (inclinado)
    const rearWindowGeometry = new THREE.BoxGeometry(length * 0.15, height * 0.25, width * 0.75);
    const rearWindow = new THREE.Mesh(rearWindowGeometry, detailMaterial);
    rearWindow.position.y = height * 0.47;
    rearWindow.position.x = -length * 0.15;
    rearWindow.rotation.x = -Math.PI * 0.15;
    group.add(rearWindow);

    // Para-choques
    const frontBumperGeometry = new THREE.BoxGeometry(length * 0.1, height * 0.12, width * 0.95);
    const frontBumper = new THREE.Mesh(frontBumperGeometry, detailMaterial);
    frontBumper.position.x = length * 0.45;
    frontBumper.position.y = height * 0.1;
    group.add(frontBumper);
    
    const rearBumperGeometry = new THREE.BoxGeometry(length * 0.1, height * 0.12, width * 0.95);
    const rearBumper = new THREE.Mesh(rearBumperGeometry, detailMaterial);
    rearBumper.position.x = -length * 0.45;
    rearBumper.position.y = height * 0.1;
    group.add(rearBumper);

    // Spoiler elevado
    const spoilerPostGeometry = new THREE.BoxGeometry(length * 0.05, height * 0.15, width * 0.1);
    const spoilerPostLeft = new THREE.Mesh(spoilerPostGeometry, detailMaterial);
    spoilerPostLeft.position.x = -length * 0.45;
    spoilerPostLeft.position.y = height * 0.45;
    spoilerPostLeft.position.z = width * 0.3;
    group.add(spoilerPostLeft);
    
    const spoilerPostRight = new THREE.Mesh(spoilerPostGeometry, detailMaterial);
    spoilerPostRight.position.x = -length * 0.45;
    spoilerPostRight.position.y = height * 0.45;
    spoilerPostRight.position.z = -width * 0.3;
    group.add(spoilerPostRight);
    
    const spoilerTopGeometry = new THREE.BoxGeometry(length * 0.15, height * 0.03, width * 0.8);
    const spoilerTop = new THREE.Mesh(spoilerTopGeometry, detailMaterial);
    spoilerTop.position.x = -length * 0.45;
    spoilerTop.position.y = height * 0.55;
    group.add(spoilerTop);

    // Faróis (mais estreitos e aerodinâmicos)
    const headlightGeometry = new THREE.BoxGeometry(length * 0.03, height * 0.07, width * 0.2);
    
    const leftHeadlight = new THREE.Mesh(headlightGeometry, lightMaterial);
    leftHeadlight.position.x = length * 0.48;
    leftHeadlight.position.y = height * 0.2;
    leftHeadlight.position.z = width * 0.3;
    group.add(leftHeadlight);
    
    const rightHeadlight = new THREE.Mesh(headlightGeometry, lightMaterial);
    rightHeadlight.position.x = length * 0.48;
    rightHeadlight.position.y = height * 0.2;
    rightHeadlight.position.z = -width * 0.3;
    group.add(rightHeadlight);
    
    // Luzes traseiras
    const taillightGeometry = new THREE.BoxGeometry(length * 0.03, height * 0.08, width * 0.2);
    const taillightMaterial = new THREE.MeshPhongMaterial({
        color: 0xff0000,
        emissive: 0xaa0000,
        shininess: 100
    });
    
    const leftTaillight = new THREE.Mesh(taillightGeometry, taillightMaterial);
    leftTaillight.position.x = -length * 0.48;
    leftTaillight.position.y = height * 0.2;
    leftTaillight.position.z = width * 0.3;
    group.add(leftTaillight);
    
    const rightTaillight = new THREE.Mesh(taillightGeometry, taillightMaterial);
    rightTaillight.position.x = -length * 0.48;
    rightTaillight.position.y = height * 0.2;
    rightTaillight.position.z = -width * 0.3;
    group.add(rightTaillight);
    
    // Grelha frontal
    const grillGeometry = new THREE.BoxGeometry(length * 0.02, height * 0.08, width * 0.5);
    const grill = new THREE.Mesh(grillGeometry, detailMaterial);
    grill.position.x = length * 0.49;
    grill.position.y = height * 0.12;
    group.add(grill);
    
    // Escape
    const exhaustGeometry = new THREE.CylinderGeometry(width * 0.04, width * 0.04, length * 0.05, 8);
    exhaustGeometry.rotateZ(Math.PI / 2);
    const exhaustMaterial = new THREE.MeshPhongMaterial({
        color: 0xaaaaaa,
        shininess: 100,
        specular: 0xffffff
    });
    
    const exhaust = new THREE.Mesh(exhaustGeometry, exhaustMaterial);
    exhaust.position.x = -length * 0.48;
    exhaust.position.y = height * 0.1;
    exhaust.position.z = -width * 0.15;
    group.add(exhaust);
}

// Jeep
function createJeep(group, width, length, height, mainMaterial, detailMaterial, lightMaterial) {
    // Corpo principal (retangular e robusto)
    const bodyGeometry = new THREE.BoxGeometry(length, height * 0.6, width);
    const body = new THREE.Mesh(bodyGeometry, mainMaterial);
    body.position.y = height * 0.3;
    group.add(body);

    // Teto
    const roofGeometry = new THREE.BoxGeometry(length * 0.7, height * 0.35, width);
    const roof = new THREE.Mesh(roofGeometry, mainMaterial);
    roof.position.y = height * 0.775;
    group.add(roof);

    // Janelas
    const windowGeometry = new THREE.BoxGeometry(length * 0.7, height * 0.25, width * 1.02);
    const windows = new THREE.Mesh(windowGeometry, detailMaterial);
    windows.position.y = height * 0.725;
    group.add(windows);

    // Para-choques reforçados
    const bumperGeometry = new THREE.BoxGeometry(length * 0.2, height * 0.15, width * 1.05);
    
    const frontBumper = new THREE.Mesh(bumperGeometry, detailMaterial);
    frontBumper.position.x = length * 0.4;
    frontBumper.position.y = height * 0.15;
    group.add(frontBumper);
    
    const rearBumper = new THREE.Mesh(bumperGeometry, detailMaterial);
    rearBumper.position.x = -length * 0.4;
    rearBumper.position.y = height * 0.15;
    group.add(rearBumper);

    // Faróis redondos
    const headlightGeometry = new THREE.CylinderGeometry(width * 0.08, width * 0.08, height * 0.05, 12);
    headlightGeometry.rotateZ(Math.PI / 2);
    
    const leftHeadlight = new THREE.Mesh(headlightGeometry, lightMaterial);
    leftHeadlight.position.x = length * 0.48;
    leftHeadlight.position.y = height * 0.35;
    leftHeadlight.position.z = width * 0.25;
    group.add(leftHeadlight);
    
    const rightHeadlight = new THREE.Mesh(headlightGeometry, lightMaterial);
    rightHeadlight.position.x = length * 0.48;
    rightHeadlight.position.y = height * 0.35;
    rightHeadlight.position.z = -width * 0.25;
    group.add(rightHeadlight);
    
    // Grade frontal
    const grillGeometry = new THREE.BoxGeometry(length * 0.05, height * 0.2, width * 0.5);
    const grill = new THREE.Mesh(grillGeometry, detailMaterial);
    grill.position.x = length * 0.45;
    grill.position.y = height * 0.35;
    group.add(grill);
}

// Carrinha de Passageiros
function createPassengerVan(group, width, length, height, mainMaterial, detailMaterial, lightMaterial) {
    // Corpo principal (mais alto e retangular)
    const bodyGeometry = new THREE.BoxGeometry(length, height * 0.75, width);
    const body = new THREE.Mesh(bodyGeometry, mainMaterial);
    body.position.y = height * 0.375;
    group.add(body);

    // Janelas laterais (várias janelas para passageiros)
    for (let i = 0; i < 3; i++) {
        const windowGeometry = new THREE.BoxGeometry(length * 0.15, height * 0.25, width * 1.01);
        const window = new THREE.Mesh(windowGeometry, detailMaterial);
        window.position.y = height * 0.5;
        window.position.x = length * (0.25 - i * 0.25);
        group.add(window);
    }

    // Janela frontal
    const frontWindowGeometry = new THREE.BoxGeometry(length * 0.15, height * 0.25, width * 0.7);
    const frontWindow = new THREE.Mesh(frontWindowGeometry, detailMaterial);
    frontWindow.position.y = height * 0.5;
    frontWindow.position.x = length * 0.425;
    group.add(frontWindow);

    // Para-choques
    const bumperGeometry = new THREE.BoxGeometry(length * 0.1, height * 0.1, width * 0.95);
    
    const frontBumper = new THREE.Mesh(bumperGeometry, detailMaterial);
    frontBumper.position.x = length * 0.45;
    frontBumper.position.y = height * 0.1;
    group.add(frontBumper);
    
    const rearBumper = new THREE.Mesh(bumperGeometry, detailMaterial);
    rearBumper.position.x = -length * 0.45;
    rearBumper.position.y = height * 0.1;
    group.add(rearBumper);

    // Faróis
    const headlightGeometry = new THREE.BoxGeometry(length * 0.05, height * 0.1, width * 0.15);
    
    const leftHeadlight = new THREE.Mesh(headlightGeometry, lightMaterial);
    leftHeadlight.position.x = length * 0.48;
    leftHeadlight.position.y = height * 0.3;
    leftHeadlight.position.z = width * 0.35;
    group.add(leftHeadlight);
    
    const rightHeadlight = new THREE.Mesh(headlightGeometry, lightMaterial);
    rightHeadlight.position.x = length * 0.48;
    rightHeadlight.position.y = height * 0.3;
    rightHeadlight.position.z = -width * 0.35;
    group.add(rightHeadlight);
}

// Carrinha de Mercadorias
function createCargoVan(group, width, length, height, mainMaterial, detailMaterial, lightMaterial) {
    // Cabine (parte dianteira)
    const cabinGeometry = new THREE.BoxGeometry(length * 0.3, height * 0.65, width);
    const cabin = new THREE.Mesh(cabinGeometry, mainMaterial);
    cabin.position.y = height * 0.325;
    cabin.position.x = length * 0.35;
    group.add(cabin);

    // Compartimento de carga (maior e mais alto)
    const cargoGeometry = new THREE.BoxGeometry(length * 0.7, height * 0.8, width);
    const cargo = new THREE.Mesh(cargoGeometry, mainMaterial);
    cargo.position.y = height * 0.4;
    cargo.position.x = -length * 0.15;
    group.add(cargo);

    // Janela da cabine
    const windowGeometry = new THREE.BoxGeometry(length * 0.25, height * 0.25, width * 0.85);
    const window = new THREE.Mesh(windowGeometry, detailMaterial);
    window.position.y = height * 0.425;
    window.position.x = length * 0.35;
    group.add(window);

    // Portas traseiras
    const doorGeometry = new THREE.BoxGeometry(length * 0.02, height * 0.6, width * 0.85);
    const door = new THREE.Mesh(doorGeometry, detailMaterial);
    door.position.y = height * 0.4;
    door.position.x = -length * 0.49;
    group.add(door);

    // Para-choques
    const bumperGeometry = new THREE.BoxGeometry(length * 0.1, height * 0.1, width * 0.95);
    
    const frontBumper = new THREE.Mesh(bumperGeometry, detailMaterial);
    frontBumper.position.x = length * 0.48;
    frontBumper.position.y = height * 0.1;
    group.add(frontBumper);
    
    const rearBumper = new THREE.Mesh(bumperGeometry, detailMaterial);
    rearBumper.position.x = -length * 0.48;
    rearBumper.position.y = height * 0.1;
    group.add(rearBumper);

    // Faróis
    const headlightGeometry = new THREE.BoxGeometry(length * 0.05, height * 0.1, width * 0.15);
    
    const leftHeadlight = new THREE.Mesh(headlightGeometry, lightMaterial);
    leftHeadlight.position.x = length * 0.48;
    leftHeadlight.position.y = height * 0.3;
    leftHeadlight.position.z = width * 0.35;
    group.add(leftHeadlight);
    
    const rightHeadlight = new THREE.Mesh(headlightGeometry, lightMaterial);
    rightHeadlight.position.x = length * 0.48;
    rightHeadlight.position.y = height * 0.3;
    rightHeadlight.position.z = -width * 0.35;
    group.add(rightHeadlight);
}

// Camião
function createTruck(group, width, length, height, mainMaterial, detailMaterial, lightMaterial, metalMaterial) {
    // Cabine
    const cabinGeometry = new THREE.BoxGeometry(length * 0.25, height * 0.65, width * 0.9);
    cabinGeometry.translate(length * 0.375, height * 0.325, 0);
    const cabin = new THREE.Mesh(cabinGeometry, mainMaterial);
    group.add(cabin);

    // Compartimento de carga
    const cargoGeometry = new THREE.BoxGeometry(length * 0.7, height * 0.75, width);
    cargoGeometry.translate(-length * 0.15, height * 0.375, 0);
    const cargo = new THREE.Mesh(cargoGeometry, detailMaterial);
    group.add(cargo);
    
    // Topo da cabine (arredondado)
    const cabinTopGeometry = new THREE.BoxGeometry(length * 0.25, height * 0.1, width * 0.9);
    cabinTopGeometry.translate(length * 0.375, height * 0.7, 0);
    cabinTopGeometry.scale(0.9, 1, 1);
    const cabinTop = new THREE.Mesh(cabinTopGeometry, mainMaterial);
    group.add(cabinTop);

    // Janela da cabine frontal
    const frontWindowGeometry = new THREE.BoxGeometry(length * 0.15, height * 0.25, width * 0.75);
    frontWindowGeometry.translate(length * 0.42, height * 0.45, 0);
    frontWindowGeometry.rotateX(Math.PI * 0.05); // Inclinar para trás
    const frontWindow = new THREE.Mesh(frontWindowGeometry, detailMaterial);
    group.add(frontWindow);
    
    // Janelas laterais
    const sideWindowGeometry = new THREE.BoxGeometry(length * 0.15, height * 0.2, width * 0.05);
    const leftWindow = new THREE.Mesh(sideWindowGeometry, detailMaterial);
    leftWindow.position.set(length * 0.37, height * 0.45, width * 0.45);
    group.add(leftWindow);
    
    const rightWindow = new THREE.Mesh(sideWindowGeometry, detailMaterial);
    rightWindow.position.set(length * 0.37, height * 0.45, -width * 0.45);
    group.add(rightWindow);

    // Detalhes metálicos na cabine
    const grillGeometry = new THREE.BoxGeometry(length * 0.05, height * 0.2, width * 0.75);
    const grill = new THREE.Mesh(grillGeometry, metalMaterial);
    grill.position.y = height * 0.2;
    grill.position.x = length * 0.49;
    group.add(grill);
    
    // Grades de proteção frontal
    const bumperGuardGeometry = new THREE.BoxGeometry(length * 0.03, height * 0.4, width * 0.05);
    
    const leftGuard = new THREE.Mesh(bumperGuardGeometry, metalMaterial);
    leftGuard.position.set(length * 0.48, height * 0.25, width * 0.35);
    group.add(leftGuard);
    
    const rightGuard = new THREE.Mesh(bumperGuardGeometry, metalMaterial);
    rightGuard.position.set(length * 0.48, height * 0.25, -width * 0.35);
    group.add(rightGuard);
    
    const topGuardGeometry = new THREE.BoxGeometry(length * 0.03, height * 0.05, width * 0.75);
    const topGuard = new THREE.Mesh(topGuardGeometry, metalMaterial);
    topGuard.position.set(length * 0.48, height * 0.45, 0);
    group.add(topGuard);

    // Para-choques
    const bumperGeometry = new THREE.BoxGeometry(length * 0.1, height * 0.1, width * 1);
    
    const frontBumper = new THREE.Mesh(bumperGeometry, metalMaterial);
    frontBumper.position.x = length * 0.495;
    frontBumper.position.y = height * 0.1;
    group.add(frontBumper);
    
    const rearBumper = new THREE.Mesh(bumperGeometry, metalMaterial);
    rearBumper.position.x = -length * 0.495;
    rearBumper.position.y = height * 0.1;
    group.add(rearBumper);

    // Faróis
    const headlightGeometry = new THREE.CylinderGeometry(width * 0.07, width * 0.07, height * 0.04, 12);
    headlightGeometry.rotateZ(Math.PI / 2);
    
    const leftHeadlight = new THREE.Mesh(headlightGeometry, lightMaterial);
    leftHeadlight.position.x = length * 0.5;
    leftHeadlight.position.y = height * 0.3;
    leftHeadlight.position.z = width * 0.25;
    group.add(leftHeadlight);
    
    const rightHeadlight = new THREE.Mesh(headlightGeometry, lightMaterial);
    rightHeadlight.position.x = length * 0.5;
    rightHeadlight.position.y = height * 0.3;
    rightHeadlight.position.z = -width * 0.25;
    group.add(rightHeadlight);
    
    // Luzes adicionais no topo da cabine
    const roofLightGeometry = new THREE.BoxGeometry(length * 0.05, height * 0.05, width * 0.3);
    const roofLightMaterial = new THREE.MeshPhongMaterial({
        color: 0xffaa00,
        emissive: 0x662200,
        shininess: 80
    });
    const roofLight = new THREE.Mesh(roofLightGeometry, roofLightMaterial);
    roofLight.position.set(length * 0.38, height * 0.78, 0);
    group.add(roofLight);
    
    // Luzes traseiras
    const taillightGeometry = new THREE.BoxGeometry(length * 0.05, height * 0.15, width * 0.1);
    const taillightMaterial = new THREE.MeshPhongMaterial({
        color: 0xff0000,
        emissive: 0xaa0000,
        shininess: 100
    });
    
    const leftTaillight = new THREE.Mesh(taillightGeometry, taillightMaterial);
    leftTaillight.position.x = -length * 0.5;
    leftTaillight.position.y = height * 0.2;
    leftTaillight.position.z = width * 0.4;
    group.add(leftTaillight);
    
    const rightTaillight = new THREE.Mesh(taillightGeometry, taillightMaterial);
    rightTaillight.position.x = -length * 0.5;
    rightTaillight.position.y = height * 0.2;
    rightTaillight.position.z = -width * 0.4;
    group.add(rightTaillight);
    
    // Chaminé de escape
    const exhaustGeometry = new THREE.CylinderGeometry(width * 0.03, width * 0.03, height * 0.5, 8);
    const exhaust = new THREE.Mesh(exhaustGeometry, metalMaterial);
    exhaust.position.x = length * 0.25;
    exhaust.position.y = height * 0.7;
    exhaust.position.z = width * 0.4;
    group.add(exhaust);
    
    // Tampa superior do escape
    const exhaustCapGeometry = new THREE.CylinderGeometry(width * 0.04, width * 0.04, height * 0.02, 8);
    const exhaustCap = new THREE.Mesh(exhaustCapGeometry, metalMaterial);
    exhaustCap.position.x = length * 0.25;
    exhaustCap.position.y = height * 0.95;
    exhaustCap.position.z = width * 0.4;
    group.add(exhaustCap);
    
    // Detalhes do compartimento de carga
    // Linhas laterais
    const cargoLineGeometry = new THREE.BoxGeometry(length * 0.7, height * 0.02, width * 1.001);
    const cargoLine = new THREE.Mesh(cargoLineGeometry, metalMaterial);
    cargoLine.position.y = height * 0.6;
    cargoLine.position.x = -length * 0.15;
    group.add(cargoLine);
    
    // Portas traseiras
    const doorFrameGeometry = new THREE.BoxGeometry(length * 0.03, height * 0.7, width * 0.95);
    const doorFrame = new THREE.Mesh(doorFrameGeometry, metalMaterial);
    doorFrame.position.x = -length * 0.48;
    doorFrame.position.y = height * 0.35;
    group.add(doorFrame);
    
    // Degraus para subir na cabine
    const stepGeometry = new THREE.BoxGeometry(length * 0.1, height * 0.03, width * 0.15);
    const leftStep = new THREE.Mesh(stepGeometry, metalMaterial);
    leftStep.position.set(length * 0.37, height * 0.05, width * 0.5);
    group.add(leftStep);
    
    const rightStep = new THREE.Mesh(stepGeometry, metalMaterial);
    rightStep.position.set(length * 0.37, height * 0.05, -width * 0.5);
    group.add(rightStep);
}

// Autocarro
function createBus(group, width, length, height, mainMaterial, detailMaterial, lightMaterial) {
    // Corpo principal (grande e retangular)
    const bodyGeometry = new THREE.BoxGeometry(length, height * 0.75, width);
    bodyGeometry.translate(0, height * 0.375, 0);
    const body = new THREE.Mesh(bodyGeometry, mainMaterial);
    group.add(body);

    // Janelas (várias ao longo do autocarro)
    const windowCount = 6; // Quantidade de janelas
    const windowWidth = length * 0.12;
    const spacing = length * 0.04;
    const startX = length * 0.35;
    
    // Faixa decorativa ao longo do ônibus
    const stripGeometry = new THREE.BoxGeometry(length * 0.9, height * 0.05, width * 1.001);
    const stripMaterial = new THREE.MeshPhongMaterial({
        color: 0xeeeeee,
        shininess: 90,
        specular: 0x444444
    });
    const strip = new THREE.Mesh(stripGeometry, stripMaterial);
    strip.position.y = height * 0.3;
    group.add(strip);
    
    // Segunda faixa decorativa
    const strip2Geometry = new THREE.BoxGeometry(length * 0.9, height * 0.03, width * 1.001);
    const strip2Material = new THREE.MeshPhongMaterial({
        color: 0x222222,
        shininess: 80,
        specular: 0x333333
    });
    const strip2 = new THREE.Mesh(strip2Geometry, strip2Material);
    strip2.position.y = height * 0.55;
    group.add(strip2);
    
    for (let i = 0; i < windowCount; i++) {
        const windowGeometry = new THREE.BoxGeometry(windowWidth, height * 0.25, width * 1.001);
        const window = new THREE.Mesh(windowGeometry, detailMaterial);
        window.position.y = height * 0.45;
        window.position.x = startX - i * (windowWidth + spacing);
        group.add(window);
    }

    // Para-brisas frontal (maior e mais detalhado)
    const frontWindowGeometry = new THREE.BoxGeometry(length * 0.08, height * 0.35, width * 0.8);
    const frontWindow = new THREE.Mesh(frontWindowGeometry, detailMaterial);
    frontWindow.position.y = height * 0.5;
    frontWindow.position.x = length * 0.46;
    group.add(frontWindow);
    
    // Para-brisas traseiro
    const rearWindowGeometry = new THREE.BoxGeometry(length * 0.06, height * 0.3, width * 0.8);
    const rearWindow = new THREE.Mesh(rearWindowGeometry, detailMaterial);
    rearWindow.position.y = height * 0.45;
    rearWindow.position.x = -length * 0.47;
    group.add(rearWindow);

    // Para-choques
    const bumperGeometry = new THREE.BoxGeometry(length * 0.12, height * 0.15, width * 0.95);
    
    const frontBumper = new THREE.Mesh(bumperGeometry, detailMaterial);
    frontBumper.position.x = length * 0.45;
    frontBumper.position.y = height * 0.12;
    group.add(frontBumper);
    
    const rearBumper = new THREE.Mesh(bumperGeometry, detailMaterial);
    rearBumper.position.x = -length * 0.45;
    rearBumper.position.y = height * 0.12;
    group.add(rearBumper);

    // Faróis principais (maiores e redondos)
    const headlightGeometry = new THREE.CylinderGeometry(height * 0.08, height * 0.08, width * 0.05, 16);
    headlightGeometry.rotateZ(Math.PI / 2);
    
    const leftHeadlight = new THREE.Mesh(headlightGeometry, lightMaterial);
    leftHeadlight.position.x = length * 0.49;
    leftHeadlight.position.y = height * 0.25;
    leftHeadlight.position.z = width * 0.35;
    group.add(leftHeadlight);
    
    const rightHeadlight = new THREE.Mesh(headlightGeometry, lightMaterial);
    rightHeadlight.position.x = length * 0.49;
    rightHeadlight.position.y = height * 0.25;
    rightHeadlight.position.z = -width * 0.35;
    group.add(rightHeadlight);
    
    // Luzes de sinalização frontais
    const signalLightGeometry = new THREE.BoxGeometry(length * 0.03, height * 0.05, width * 0.08);
    const signalLightMaterial = new THREE.MeshPhongMaterial({
        color: 0xffaa00,
        emissive: 0x552200,
        shininess: 80
    });
    
    const leftSignalLight = new THREE.Mesh(signalLightGeometry, signalLightMaterial);
    leftSignalLight.position.x = length * 0.48;
    leftSignalLight.position.y = height * 0.18;
    leftSignalLight.position.z = width * 0.4;
    group.add(leftSignalLight);
    
    const rightSignalLight = new THREE.Mesh(signalLightGeometry, signalLightMaterial);
    rightSignalLight.position.x = length * 0.48;
    rightSignalLight.position.y = height * 0.18;
    rightSignalLight.position.z = -width * 0.4;
    group.add(rightSignalLight);
    
    // Luzes traseiras
    const taillightGeometry = new THREE.BoxGeometry(length * 0.03, height * 0.15, width * 0.1);
    const taillightMaterial = new THREE.MeshPhongMaterial({
        color: 0xff0000,
        emissive: 0xaa0000,
        shininess: 100
    });
    
    const leftTaillight = new THREE.Mesh(taillightGeometry, taillightMaterial);
    leftTaillight.position.x = -length * 0.48;
    leftTaillight.position.y = height * 0.25;
    leftTaillight.position.z = width * 0.4;
    group.add(leftTaillight);
    
    const rightTaillight = new THREE.Mesh(taillightGeometry, taillightMaterial);
    rightTaillight.position.x = -length * 0.48;
    rightTaillight.position.y = height * 0.25;
    rightTaillight.position.z = -width * 0.4;
    group.add(rightTaillight);
    
    // Teto ligeiramente arredondado
    const roofGeometry = new THREE.BoxGeometry(length, height * 0.05, width);
    roofGeometry.scale(1, 1, 0.95); // Ligeiramente mais estreito
    roofGeometry.translate(0, height * 0.775, 0);
    const roof = new THREE.Mesh(roofGeometry, mainMaterial);
    group.add(roof);
    
    // Porta
    const doorGeometry = new THREE.BoxGeometry(length * 0.1, height * 0.5, width * 0.05);
    const doorMaterial = detailMaterial.clone();
    doorMaterial.transparent = true;
    doorMaterial.opacity = 0.8;
    const door = new THREE.Mesh(doorGeometry, doorMaterial);
    door.position.x = length * 0.2;
    door.position.y = height * 0.3;
    door.position.z = width * 0.425;
    group.add(door);
    
    // Malas (suporte inferior)
    const luggageCompGeometry = new THREE.BoxGeometry(length * 0.7, height * 0.2, width * 0.9);
    const luggageCompMaterial = new THREE.MeshPhongMaterial({
        color: 0x333333,
        shininess: 30
    });
    const luggageComp = new THREE.Mesh(luggageCompGeometry, luggageCompMaterial);
    luggageComp.position.y = height * 0.12;
    group.add(luggageComp);
    
    // Detalhes adicionais - Limpadores de para-brisa
    const wiperGeometry = new THREE.BoxGeometry(length * 0.05, height * 0.01, width * 0.3);
    const wiperMaterial = new THREE.MeshPhongMaterial({
        color: 0x111111,
        shininess: 30
    });
    const wiper = new THREE.Mesh(wiperGeometry, wiperMaterial);
    wiper.position.x = length * 0.46;
    wiper.position.y = height * 0.65;
    wiper.rotation.x = Math.PI * 0.1;
    group.add(wiper);
}

// Função para verificar colisões com veículos
function checkVehicleCollisions() {
    if (isPaused) return;
    if (isAnimating) return; // Não verificar durante animações
    
    const gridSize = config.gridSize;
    const cellSize = config.cellSize;
    const halfGrid = (gridSize * cellSize) / 2;
    
    // Posição atual do jogador no mundo
    const playerWorldX = (playerPosition.x * cellSize) - halfGrid + cellSize / 2;
    const playerWorldZ = -((playerPosition.y * cellSize) - halfGrid + cellSize / 2);
    
    // Raio de colisão do jogador (metade do tamanho da célula)
    const playerRadius = cellSize * 0.4;
    
    // Para cada veículo ativo
    for (const vehicle of vehicles) {
        // Verificar se o veículo está na mesma linha que o jogador
        if (Math.abs(vehicle.position.z - playerWorldZ) < cellSize * 0.4) {
            // Verificar a distância horizontal
            const vehicleSize = vehicle.type.size * cellSize;
            const vehicleHalfWidth = cellSize * 0.4; // 80% da largura da célula, dividido por 2
            
            // Calcular a diferença nas posições X
            const dx = vehicle.position.x - playerWorldX;
            
            // Verificar se há colisão (considerando o tamanho do veículo)
            if (Math.abs(dx) < (vehicleSize / 2 + playerRadius) * 0.8 && 
                Math.abs(vehicle.position.z - playerWorldZ) < (vehicleHalfWidth + playerRadius) * 0.8) {
                
                // Ocorreu uma colisão! Reiniciar o jogador na posição inicial
                resetPlayerAfterCollision();
                break;
            }
        }
    }
}

// Função para reiniciar o jogador após uma colisão
function resetPlayerAfterCollision() {
    // Posição inicial do jogador
    playerPosition = { x: Math.floor(config.gridSize / 2), y: 0 };
    
    // Reiniciar direção
    playerDirection = 0; // Virado para cima
    
    // Atualizar posição sem animação
    updatePlayerPosition(false, false);
    
    console.log("Colisão com veículo! Jogador reiniciado.");
}

// Função para criar veículos iniciais em cada faixa de trânsito
function createInitialVehicles(terrainRows) {
    // Aguardar até que as faixas estejam inicializadas
    if (vehicleLanes.length === 0) return;
    
    console.log("Criando veículos iniciais...");
    
    const gridSize = config.gridSize;
    const cellSize = config.cellSize;
    const halfGrid = (gridSize * cellSize) / 2;
    
    // Para cada faixa de trânsito
    for (let i = 0; i < vehicleLanes.length; i++) {
        const lane = vehicleLanes[i];
        
        // Número aleatório de veículos iniciais para cada faixa (1 a 3)
        const numInitialVehicles = Math.floor(Math.random() * 3) + 1;
        
        // Criar veículos bem espaçados na faixa
        for (let j = 0; j < numInitialVehicles; j++) {
            // Selecionar um tipo de veículo aleatório
            const vehicleType = selectVehicleType();
            
            // Calcular uma posição X aleatória dentro da grid
            // Distribuir bem os veículos
            const segmentSize = (gridSize * cellSize) / numInitialVehicles;
            const segmentStart = -halfGrid + j * segmentSize;
            const segmentEnd = segmentStart + segmentSize;
            
            // Posição X aleatória dentro do segmento
            const xPos = segmentStart + Math.random() * (segmentEnd - segmentStart - vehicleType.size * cellSize);
            
            // Posição Z baseada na linha da faixa
            const zPos = -((lane.laneIndex * cellSize) - halfGrid + cellSize / 2);
            
            // Verificar se há espaço suficiente para o veículo
            if (isPositionClear(i, xPos, vehicleType.size * cellSize)) {
                // Criar o modelo 3D do veículo
                const vehicle = createVehicleModel(vehicleType);
                
                // Configurar a posição do veículo
                vehicle.position.set(xPos, vehicleType.height * cellSize / 2, zPos);
                
                // Rotacionar com base na direção
                if (!lane.direction) {
                    vehicle.rotation.y = Math.PI;
                }
                
                // Adicionar o veículo ao grupo da faixa
                vehicleGroups[i].add(vehicle);
                
                // Armazenar informações do veículo para atualização
                vehicles.push({
                    mesh: vehicle,
                    lane: lane,
                    laneIndex: i,
                    type: vehicleType,
                    position: { x: xPos, z: zPos },
                    direction: lane.direction,
                    speed: config.baseVehicleSpeed * lane.speedMultiplier
                });
                
                console.log(`Veículo inicial criado na faixa ${i} na posição x=${xPos.toFixed(2)}`);
            }
        }
    }
}

// Verificar se uma posição está livre para criar um veículo
function isPositionClear(laneIndex, xPos, vehicleLength) {
    const minimumGap = config.cellSize * 2; // Espaço mínimo entre veículos
    
    for (const existingVehicle of vehicles) {
        // Verificar apenas veículos na mesma faixa
        if (existingVehicle.laneIndex === laneIndex) {
            // Calcular o comprimento do veículo existente
            const existingLength = existingVehicle.type.size * config.cellSize * 0.9;
            const existingX = existingVehicle.position.x;
            
            // Verificar se há sobreposição
            if (Math.abs(xPos - existingX) < (vehicleLength / 2 + existingLength / 2 + minimumGap)) {
                return false; // Posição ocupada
            }
        }
    }
    
    return true; // Posição livre
}

// Verificar se uma posição está livre para criar um tronco
function isLogPositionClear(laneIndex, xPos, logLength) {
    const minimumGap = config.cellSize * logConfig.minimumGap; // Espaço mínimo entre troncos
    
    for (const existingLog of logs) {
        // Verificar apenas troncos na mesma faixa
        if (existingLog.laneIndex === laneIndex) {
            const existingX = existingLog.mesh.position.x;
            const existingLength = existingLog.length * config.cellSize;
            
            // Verificar se há sobreposição
            if (Math.abs(xPos - existingX) < (logLength / 2 + existingLength / 2 + minimumGap)) {
                return false; // Posição ocupada
            }
        }
    }
    
    return true; // Posição livre
}

// Função para atualizar a textura da água em todas as superfícies
function updateWaterTextures() {
    const now = Date.now();
    
    // Atualizar o frame apenas se passou tempo suficiente
    if (now - lastTextureUpdateTime > TEXTURE_FRAME_DURATION) {
        // Avançar para o próximo frame
        currentTextureIndex = (currentTextureIndex + 1) % waterTextures.length;
        lastTextureUpdateTime = now;
        
        // Atualizar todas as superfícies de água com o novo frame
        for (const mesh of waterSurfaces) {
            if (mesh.material) {
                mesh.material.map = waterTextures[currentTextureIndex];
                mesh.material.map.needsUpdate = true;
            }
        }
    }
}

// Implementação simples de função de seed para gerar números pseudo-aleatórios consistentes
function seededRandom(seed) {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
}

// Função para inicializar as faixas de troncos nos rios
function initializeLogLanes(terrainRows) {
    logLanes = [];
    lastLogTime = [];
    logGroups = [];
    logs = [];
    
    const gridSize = config.gridSize;
    
    // Para cada linha y do terreno
    for (let y = 0; y < gridSize; y++) {
        // Verificar se é água (tipo 0)
        if (terrainRows[y] === 0) { // WATER
            // Decidir aleatoriamente a direção dos troncos nesta faixa
            // true = da esquerda para a direita, false = da direita para a esquerda
            const direction = Math.random() > 0.5;
            
            // Decidir uma velocidade aleatória para a faixa (variação de ±30%)
            const speedMultiplier = 0.7 + Math.random() * 0.6; // 0.7 a 1.3
            
            // Armazenar informações desta faixa
            logLanes.push({
                laneIndex: y,
                direction: direction,
                speedMultiplier: speedMultiplier
            });
            
            // Inicializar o tempo do último tronco (valor aleatório para escalonar o início)
            lastLogTime.push(Date.now() - Math.random() * logConfig.interval);
            
            // Criar um grupo para todos os troncos desta faixa
            const laneGroup = new THREE.Group();
            scene.add(laneGroup);
            logGroups.push(laneGroup);
            
            console.log(`Faixa de troncos #${logLanes.length} inicializada na linha y=${y}, direção: ${direction ? "→" : "←"}, velocidade: ${speedMultiplier.toFixed(2)}x`);
        }
    }
}

// Função para criar um tronco
function createLog(lane, laneIndex) {
    const gridSize = config.gridSize;
    const cellSize = config.cellSize;
    const halfGrid = (gridSize * cellSize) / 2;
    
    // Determinar o comprimento do tronco (em células)
    const logLength = logConfig.minLength + Math.floor(Math.random() * (logConfig.maxLength - logConfig.minLength + 1));
    const logWidth = cellSize * logConfig.width;
    const logHeight = logConfig.height;
    
    // Verificar se há espaço suficiente para criar o tronco
    let xPos;
    if (lane.direction) {
        // Da esquerda para a direita: começa fora da tela à esquerda
        xPos = -halfGrid - (logLength * cellSize) / 2;
    } else {
        // Da direita para a esquerda: começa fora da tela à direita
        xPos = halfGrid + (logLength * cellSize) / 2;
    }
    
    // Verificar se a posição está livre para criar o tronco
    if (!isLogPositionClear(laneIndex, xPos, logLength * cellSize)) {
        console.log("Posição ocupada, não criando tronco");
        return null;
    }
    
    // Posição Z (profundidade) baseada no índice da faixa
    const zPos = -((lane.laneIndex * cellSize) - halfGrid + cellSize / 2);
    
    // Criar o grupo do tronco
    const logGroup = new THREE.Group();
    
    // Criar o corpo principal do tronco
    const logGeometry = new THREE.CylinderGeometry(
        logHeight / 2, // raio superior
        logHeight / 2, // raio inferior
        logLength * cellSize, // altura (comprimento do tronco)
        8, // segmentos radiais
        1, // segmentos de altura
        false // aberto ou fechado
    );
    
    // Rotacionar o cilindro para ficar na horizontal
    logGeometry.rotateZ(Math.PI / 2);
    
    // Material do tronco com textura de madeira
    const logMaterial = new THREE.MeshPhongMaterial({
        color: logConfig.color,
        shininess: 10,
        specular: 0x333333
    });
    
    const logMesh = new THREE.Mesh(logGeometry, logMaterial);
    logGroup.add(logMesh);
    
    // Adicionar detalhes ao tronco (anéis e texturas)
    addLogDetails(logGroup, logLength * cellSize, logHeight);
    
    // Posicionar o tronco
    logGroup.position.set(xPos, -0.05, zPos); // Ligeiramente acima da água
    
    // Adicionar o tronco ao grupo da faixa
    logGroups[laneIndex].add(logGroup);
    
    // Calcular a velocidade fixa para esta faixa (sem variação aleatória)
    const speed = (lane.direction ? 1 : -1) * logConfig.speed * lane.speedMultiplier;
    
    // Armazenar informações do tronco
    const logInfo = {
        mesh: logGroup,
        lane: lane,
        laneIndex: laneIndex,
        length: logLength,
        speed: speed,
        direction: lane.direction,
        bounds: {
            left: xPos - (logLength * cellSize) / 2,
            right: xPos + (logLength * cellSize) / 2,
            front: zPos - logWidth / 2,
            back: zPos + logWidth / 2
        },
        gridCells: [] // Células da grid que este tronco ocupa
    };
    
    // Adicionar ao array de troncos
    logs.push(logInfo);
    
    return logInfo;
}

// Função para adicionar detalhes ao tronco
function addLogDetails(logGroup, length, height) {
    const radius = height / 2;
    
    // Adicionar anéis nas extremidades
    const ringGeometry = new THREE.RingGeometry(radius * 0.5, radius, 8);
    const ringMaterial = new THREE.MeshPhongMaterial({
        color: logConfig.darkColor,
        side: THREE.DoubleSide
    });
    
    // Anel da esquerda
    const leftRing = new THREE.Mesh(ringGeometry, ringMaterial);
    leftRing.position.set(-length/2, 0, 0);
    leftRing.rotation.y = Math.PI / 2;
    logGroup.add(leftRing);
    
    // Anel da direita
    const rightRing = new THREE.Mesh(ringGeometry, ringMaterial);
    rightRing.position.set(length/2, 0, 0);
    rightRing.rotation.y = -Math.PI / 2;
    logGroup.add(rightRing);
    
    // Adicionar linhas na superfície para simular a textura da madeira
    const lineCount = Math.floor(length / 0.5);
    const lineMaterial = new THREE.MeshPhongMaterial({
        color: logConfig.darkColor
    });
    
    for (let i = 0; i < lineCount; i++) {
        // Posição aleatória ao longo do tronco
        const xPos = -length/2 + Math.random() * length;
        
        // Rotação aleatória em torno do tronco
        const angle = Math.random() * Math.PI * 2;
        const yPos = Math.sin(angle) * radius * 0.9;
        const zPos = Math.cos(angle) * radius * 0.9;
        
        // Criar uma pequena linha
        const lineGeometry = new THREE.BoxGeometry(0.05, 0.02, 0.2);
        const line = new THREE.Mesh(lineGeometry, lineMaterial);
        line.position.set(xPos, yPos, zPos);
        
        // Rotação para seguir a curvatura do tronco
        line.lookAt(xPos, 0, 0);
        logGroup.add(line);
    }
    
    // Adicionar alguns nós na madeira
    const knotCount = Math.floor(length / 1.5);
    for (let i = 0; i < knotCount; i++) {
        // Posição aleatória ao longo do tronco
        const xPos = -length/2 + Math.random() * length;
        
        // Rotação aleatória em torno do tronco
        const angle = Math.random() * Math.PI * 2;
        const yPos = Math.sin(angle) * radius * 0.95;
        const zPos = Math.cos(angle) * radius * 0.95;
        
        // Criar um nó (pequena esfera achatada)
        const knotGeometry = new THREE.SphereGeometry(0.1, 8, 8);
        knotGeometry.scale(1, 0.5, 1);
        const knotMaterial = new THREE.MeshPhongMaterial({
            color: logConfig.darkColor
        });
        const knot = new THREE.Mesh(knotGeometry, knotMaterial);
        knot.position.set(xPos, yPos, zPos);
        
        // Rotação para seguir a curvatura do tronco
        knot.lookAt(xPos, 0, 0);
        logGroup.add(knot);
    }
}

// Função para atualizar os troncos (criar novos e mover existentes)
function updateLogs() {
    const now = Date.now();
    const gridSize = config.gridSize;
    const cellSize = config.cellSize;
    const halfGrid = (gridSize * cellSize) / 2;
    
    if (isPaused) return;

    // Para cada faixa de troncos
    for (let i = 0; i < logLanes.length; i++) {
        const lane = logLanes[i];
        
        // Verificar se é hora de criar um novo tronco
        if (now - lastLogTime[i] > 
            logConfig.interval + (Math.random() * 2 - 1) * logConfig.intervalVariation) {
            
            // Tentar criar um novo tronco
            const newLog = createLog(lane, i);
            
            // Se o tronco foi criado com sucesso, atualizar o tempo do último tronco
            if (newLog) {
                lastLogTime[i] = now;
            } else {
                // Se não foi possível criar o tronco, tentar novamente mais tarde
                lastLogTime[i] = now - logConfig.interval / 2;
            }
        }
    }
    
    // Mover os troncos existentes
    moveLogs();
    
    // Atualizar as células da grid ocupadas por cada tronco
    updateLogGridCells();
    
    // Verificar colisões com água (jogador cai na água)
    checkWaterCollisions();
}

// Função para mover os troncos
function moveLogs() {
    const gridSize = config.gridSize;
    const cellSize = config.cellSize;
    const halfGrid = (gridSize * cellSize) / 2;
    
    // Percorrer todos os troncos
    for (let i = logs.length - 1; i >= 0; i--) {
        const log = logs[i];
        
        // Mover o tronco na direção apropriada
        log.mesh.position.x += log.speed;
        
        // Atualizar os limites do tronco
        const halfLength = (log.length * cellSize) / 2;
        log.bounds.left = log.mesh.position.x - halfLength;
        log.bounds.right = log.mesh.position.x + halfLength;
        
        // Verificar se o tronco saiu completamente da tela
        if ((log.direction && log.bounds.left > halfGrid) || 
            (!log.direction && log.bounds.right < -halfGrid)) {
            
            // Remover o tronco da cena
            logGroups[log.laneIndex].remove(log.mesh);
            
            // Remover da lista de troncos
            logs.splice(i, 1);
            
            // Se o jogador estava neste tronco, ele cai na água
            if (playerOnLog === log) {
                playerOnLog = null;
                resetPlayerAfterWaterCollision();
            }
        }
        
        // Se o jogador está neste tronco, movê-lo junto
        if (playerOnLog === log) {
            player.position.x += log.speed;
            playerPosition.x = Math.round((player.position.x + halfGrid) / cellSize);
            
            // Verificar se o jogador caiu do tronco (saiu dos limites)
            if (player.position.x < log.bounds.left || player.position.x > log.bounds.right) {
                playerOnLog = null;
                resetPlayerAfterWaterCollision();
            }
        }
    }
}

// Função para atualizar as células da grid ocupadas por cada tronco
function updateLogGridCells() {
    const gridSize = config.gridSize;
    const cellSize = config.cellSize;
    const halfGrid = (gridSize * cellSize) / 2;
    
    // Limpar todas as células de troncos
    for (let x = 0; x < gridSize; x++) {
        for (let y = 0; y < gridSize; y++) {
            if (grid[x] && grid[x][y]) {
                grid[x][y].hasLog = false;
                grid[x][y].logRef = null;
            }
        }
    }
    
    // Para cada tronco, atualizar as células que ele ocupa
    for (const log of logs) {
        log.gridCells = [];
        
        // Calcular as células da grid que este tronco ocupa
        const startX = Math.max(0, Math.floor((log.bounds.left + halfGrid) / cellSize));
        const endX = Math.min(gridSize - 1, Math.floor((log.bounds.right + halfGrid) / cellSize));
        const y = log.lane.laneIndex;
        
        // Marcar cada célula como ocupada por este tronco
        for (let x = startX; x <= endX; x++) {
            if (x >= 0 && x < gridSize && y >= 0 && y < gridSize && grid[x] && grid[x][y]) {
                grid[x][y].hasLog = true;
                grid[x][y].logRef = log;
                log.gridCells.push({x, y});
            }
        }
    }
}

// Função para verificar colisões com água
function checkWaterCollisions() {
    // Obter a posição atual do jogador na grid
    const x = playerPosition.x;
    const y = playerPosition.y;
    
    if (isPaused) return;
    // Verificar se a posição é válida
    if (x < 0 || x >= config.gridSize || y < 0 || y >= config.gridSize || !grid[x] || !grid[x][y]) {
        return;
    }
    
    // Verificar se o jogador está em uma célula de água
    if (grid[x][y].type === 0) { // WATER
        // Verificar se há um tronco nesta célula
        if (grid[x][y].hasLog) {
            // Jogador está em um tronco
            playerOnLog = grid[x][y].logRef;
            console.log("Jogador está em um tronco");
        } else {
            // Se o jogador não estava em um tronco antes, ele caiu na água
            if (!playerOnLog) {
                console.log("Jogador está na água sem tronco!");
                resetPlayerAfterWaterCollision();
            } else {
                // O jogador estava em um tronco, mas agora não está mais
                // Isso pode acontecer durante a animação, então verificamos a posição real
                const gridSize = config.gridSize;
                const cellSize = config.cellSize;
                const halfGrid = (gridSize * cellSize) / 2;
                
                // Posição atual do jogador no mundo
                const playerWorldX = player.position.x;
                const playerWorldZ = player.position.z;
                
                // Verificar se o jogador ainda está sobre o tronco antigo
                const log = playerOnLog;
                if (playerWorldX >= log.bounds.left && playerWorldX <= log.bounds.right &&
                    Math.abs(playerWorldZ - (-((log.lane.laneIndex * cellSize) - halfGrid + cellSize / 2))) < cellSize * 0.4) {
                    // Ainda está sobre o tronco, não fazer nada
                    return;
                } else {
                    // Não está mais sobre o tronco e está na água
                    playerOnLog = null;
                    console.log("Jogador caiu do tronco para a água!");
                    resetPlayerAfterWaterCollision();
                }
            }
        }
    } else {
        // Jogador não está na água, então não está em um tronco
        playerOnLog = null;
    }
}

// Função para resetar o jogador após cair na água
function resetPlayerAfterWaterCollision() {
    console.log("Jogador caiu na água!");
    
    // Efeito visual de splash
    createWaterSplash(player.position.x, player.position.z);
    
    // Resetar posição do jogador para o início (mesma posição inicial que após colisão com veículo)
    playerPosition.x = Math.floor(config.gridSize / 2);
    playerPosition.y = 0;
    playerDirection = 0; // Olhando para cima
    
    // Atualizar posição do jogador sem animação
    updatePlayerPosition(false, false);
    
    // Resetar referência ao tronco
    playerOnLog = null;
}

// Função para criar um efeito de splash na água
function createWaterSplash(x, z) {
    // Criar grupo para as partículas
    const splashGroup = new THREE.Group();
    scene.add(splashGroup);

    // Criar partículas do splash
    const particleCount = 30;
    const splashGeometry = new THREE.BufferGeometry();
    const splashMaterial = new THREE.PointsMaterial({
        color: 0x3498DB,
        size: 0.3,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending
    });

    // Criar partículas em forma de círculo
    const positions = new Float32Array(particleCount * 3);
    const velocities = [];
    const startTime = Date.now();
    const duration = 1500;

    for (let i = 0; i < particleCount; i++) {
        const angle = (i / particleCount) * Math.PI * 2;
        const radius = 0.2;
        positions[i * 3] = x + Math.cos(angle) * radius;
        positions[i * 3 + 1] = 0.1; // Altura inicial
        positions[i * 3 + 2] = z + Math.sin(angle) * radius;

        // Velocidade inicial em direção ao centro
        velocities.push({
            x: -Math.cos(angle) * 0.05,
            y: 0.1 + Math.random() * 0.1,
            z: -Math.sin(angle) * 0.05
        });
    }

    splashGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const splashParticles = new THREE.Points(splashGeometry, splashMaterial);
    splashGroup.add(splashParticles);

    // Criar ondas circulares
    const waveGeometry = new THREE.RingGeometry(0.1, 0.2, 32);
    const waveMaterial = new THREE.MeshPhongMaterial({
        color: 0x3498DB,
        transparent: true,
        opacity: 0.6,
        side: THREE.DoubleSide,
        shininess: 100
    });

    const waves = [];
    for (let i = 0; i < 3; i++) {
        const wave = new THREE.Mesh(waveGeometry, waveMaterial.clone());
        wave.position.set(x, 0.01, z);
        wave.rotation.x = -Math.PI / 2;
        wave.scale.set(0.5, 0.5, 0.5);
        splashGroup.add(wave);
        waves.push({
            mesh: wave,
            startTime: Date.now() + i * 200,
            duration: 1000
        });
    }

    // Criar bolhas subindo
    const bubbleCount = 15;
    const bubbleGeometry = new THREE.SphereGeometry(0.05, 8, 8);
    const bubbleMaterial = new THREE.MeshPhongMaterial({
        color: 0xFFFFFF,
        transparent: true,
        opacity: 0.6,
        shininess: 100
    });

    const bubbles = [];
    for (let i = 0; i < bubbleCount; i++) {
        const bubble = new THREE.Mesh(bubbleGeometry, bubbleMaterial.clone());
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.random() * 0.3;
        bubble.position.set(
            x + Math.cos(angle) * radius,
            -0.2,
            z + Math.sin(angle) * radius
        );
        splashGroup.add(bubble);
        bubbles.push({
            mesh: bubble,
            velocity: {
                x: (Math.random() - 0.5) * 0.02,
                y: 0.05 + Math.random() * 0.05,
                z: (Math.random() - 0.5) * 0.02
            },
            startTime: Date.now() + Math.random() * 500
        });
    }

    // Animar o splash
    function animateSplash() {
        const elapsed = Date.now() - startTime;

        if (elapsed < duration) {
            // Animar partículas do splash
            const positions = splashParticles.geometry.attributes.position.array;
            for (let i = 0; i < particleCount; i++) {
                positions[i * 3] += velocities[i].x;
                positions[i * 3 + 1] += velocities[i].y;
                positions[i * 3 + 2] += velocities[i].z;
                velocities[i].y -= 0.01; // Gravidade
            }
            splashParticles.geometry.attributes.position.needsUpdate = true;

            // Animar ondas
            waves.forEach(wave => {
                const waveElapsed = Date.now() - wave.startTime;
                if (waveElapsed < wave.duration) {
                    const progress = waveElapsed / wave.duration;
                    wave.mesh.scale.set(1 + progress * 2, 1 + progress * 2, 1 + progress * 2);
                    wave.mesh.material.opacity = 0.6 * (1 - progress);
                }
            });

            // Animar bolhas
            bubbles.forEach(bubble => {
                const bubbleElapsed = Date.now() - bubble.startTime;
                if (bubbleElapsed < 1000) {
                    bubble.mesh.position.x += bubble.velocity.x;
                    bubble.mesh.position.y += bubble.velocity.y;
                    bubble.mesh.position.z += bubble.velocity.z;
                    bubble.mesh.material.opacity = 0.6 * (1 - bubbleElapsed / 1000);
                }
            });

            requestAnimationFrame(animateSplash);
        } else {
            scene.remove(splashGroup);
        }
    }

    animateSplash();
}

// Função para criar troncos iniciais nas faixas de rio
function createInitialLogs() {
    // Para cada faixa de troncos
    for (let i = 0; i < logLanes.length; i++) {
        const lane = logLanes[i];
        
        // Criar alguns troncos iniciais distribuídos pela faixa (2 a 4 troncos por faixa)
        const logsPerLane = 2 + Math.floor(Math.random() * 3);
        const gridSize = config.gridSize;
        const cellSize = config.cellSize;
        const halfGrid = (gridSize * cellSize) / 2;
        
        // Dividir a área visível em segmentos para distribuir os troncos
        const segmentSize = (gridSize * cellSize) / logsPerLane;
        
        for (let j = 0; j < logsPerLane; j++) {
            // Calcular a posição inicial baseada na direção do movimento
            let randomPos;
            if (lane.direction) {
                // Para troncos que se movem da esquerda para a direita
                // Distribuir os troncos desde fora da tela esquerda até o início da grid
                const segmentStart = -halfGrid - (gridSize * cellSize) + (j * segmentSize);
                const segmentEnd = segmentStart + segmentSize;
                randomPos = segmentStart + Math.random() * (segmentEnd - segmentStart);
            } else {
                // Para troncos que se movem da direita para a esquerda
                // Distribuir os troncos desde o final da grid até fora da tela direita
                const segmentStart = halfGrid + (j * segmentSize);
                const segmentEnd = segmentStart + segmentSize;
                randomPos = segmentStart + Math.random() * (segmentEnd - segmentStart);
            }
            
            // Criar um tronco
            const log = createLog(lane, i);
            
            // Se o tronco foi criado com sucesso, posicioná-lo no segmento
            if (log) {
                log.mesh.position.x = randomPos;
                // Atualizar os limites do tronco
                const halfLength = (log.length * cellSize) / 2;
                log.bounds.left = randomPos - halfLength;
                log.bounds.right = randomPos + halfLength;
                
                // Verificar se a posição está livre
                if (!isLogPositionClear(i, randomPos, log.length * cellSize)) {
                    // Se a posição não estiver livre, remover o tronco
                    logGroups[i].remove(log.mesh);
                    logs.pop(); // Remove o último log adicionado
                    continue;
                }
            }
        }
    }
    
    // Atualizar as células da grid ocupadas pelos troncos
    updateLogGridCells();
}

// Função para lidar com a morte do jogador
function handlePlayerDeath(deathPosition) {
    // Evita múltiplos menus de morte
    if (document.getElementById('death-menu-overlay')) return;
    // Desativar controles temporariamente
    isAnimating = true;
    
    // Salvar a posição atual da câmera
    const originalCameraPosition = camera.position.clone();
    const originalCameraRotation = camera.rotation.clone();
    
    // Criar uma animação da câmera se aproximando do local da morte
    const deathCameraPosition = {
        x: deathPosition.x,
        y: config.cellSize * 3, // Altura da câmera
        z: deathPosition.z + config.cellSize * 2, // Um pouco atrás do ponto de morte
        rotX: -Math.PI / 4 // Ângulo para baixo
    };

    // Criar overlay de fade
    const fadeOverlay = document.createElement('div');
    fadeOverlay.id = 'death-menu-overlay';
    fadeOverlay.style.position = 'fixed';
    fadeOverlay.style.top = '0';
    fadeOverlay.style.left = '0';
    fadeOverlay.style.width = '100%';
    fadeOverlay.style.height = '100%';
    fadeOverlay.style.backgroundColor = 'rgba(0, 0, 0, 0)';
    fadeOverlay.style.transition = 'background-color 1s ease-in-out';
    fadeOverlay.style.zIndex = '999';
    document.body.appendChild(fadeOverlay);
    
    // Criar e mostrar o menu de reinício
    const deathMenu = document.createElement('div');
    deathMenu.style.position = 'fixed';
    deathMenu.style.top = '50%';
    deathMenu.style.left = '50%';
    deathMenu.style.transform = 'translate(-50%, -50%) scale(0.8)';
    deathMenu.style.background = 'rgba(0, 0, 0, 0.9)';
    deathMenu.style.padding = '30px';
    deathMenu.style.borderRadius = '15px';
    deathMenu.style.textAlign = 'center';
    deathMenu.style.zIndex = '1000';
    deathMenu.style.opacity = '0';
    deathMenu.style.transition = 'all 0.5s ease-out';
    deathMenu.style.boxShadow = '0 0 20px rgba(0, 0, 0, 0.5)';
    deathMenu.style.border = '2px solid rgba(255, 255, 255, 0.1)';
    
    const deathMessage = document.createElement('h2');
    deathMessage.textContent = 'Game Over!';
    deathMessage.style.color = '#ff4444';
    deathMessage.style.marginBottom = '20px';
    deathMessage.style.fontSize = '36px';
    deathMessage.style.textShadow = '0 0 10px rgba(255, 68, 68, 0.5)';
    deathMessage.style.fontFamily = "'Playgum', sans-serif";
    
    const scoreDisplay = document.createElement('div');
    scoreDisplay.style.color = '#ffffff';
    scoreDisplay.style.marginBottom = '30px';
    scoreDisplay.style.fontSize = '24px';
    scoreDisplay.textContent = `Pontuação: ${Math.floor(currentScore)}`;
    
    const restartButton = document.createElement('button');
    restartButton.textContent = 'Reiniciar Jogo';
    restartButton.style.padding = '15px 30px';
    restartButton.style.fontSize = '18px';
    restartButton.style.cursor = 'pointer';
    restartButton.style.backgroundColor = '#4CAF50';
    restartButton.style.color = 'white';
    restartButton.style.border = 'none';
    restartButton.style.borderRadius = '8px';
    restartButton.style.transition = 'all 0.3s ease';
    restartButton.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.2)';
    
    // Efeito hover no botão
    restartButton.onmouseover = () => {
        restartButton.style.backgroundColor = '#45a049';
        restartButton.style.transform = 'scale(1.05)';
    };
    restartButton.onmouseout = () => {
        restartButton.style.backgroundColor = '#4CAF50';
        restartButton.style.transform = 'scale(1)';
    };
    
    deathMenu.appendChild(deathMessage);
    deathMenu.appendChild(scoreDisplay);
    deathMenu.appendChild(restartButton);
    document.body.appendChild(deathMenu);
    
    // Animar a câmera para a posição de morte
    new TWEEN.Tween(camera.position)
        .to({
            x: deathCameraPosition.x,
            y: deathCameraPosition.y,
            z: deathCameraPosition.z
        }, 1000)
        .easing(TWEEN.Easing.Quadratic.Out)
        .start();
    
    new TWEEN.Tween(camera.rotation)
        .to({
            x: deathCameraPosition.rotX,
            y: 0,
            z: 0
        }, 1000)
        .easing(TWEEN.Easing.Quadratic.Out)
        .start();
    
    // Animar o fade e o menu
    setTimeout(() => {
        fadeOverlay.style.backgroundColor = 'rgba(0, 0, 0, 0.7)';
        deathMenu.style.opacity = '1';
        deathMenu.style.transform = 'translate(-50%, -50%) scale(1)';
    }, 500);
    
    // Evento de clique no botão de reinício
    restartButton.addEventListener('click', () => {
        // Animar a saída do menu
        deathMenu.style.opacity = '0';
        deathMenu.style.transform = 'translate(-50%, -50%) scale(0.8)';
        fadeOverlay.style.backgroundColor = 'rgba(0, 0, 0, 0)';
        
        setTimeout(() => {
            // Remover os elementos
            if (deathMenu.parentNode) deathMenu.parentNode.removeChild(deathMenu);
            if (fadeOverlay.parentNode) fadeOverlay.parentNode.removeChild(fadeOverlay);
            
            // Resetar o nível e a pontuação
            currentLevel = 1;
            currentScore = 0;
            applyDifficulty();
            updateLevelPanel();
            updateScorePanel();
            
            // Animar a câmera de volta à posição original
            new TWEEN.Tween(camera.position)
                .to({
                    x: originalCameraPosition.x,
                    y: originalCameraPosition.y,
                    z: originalCameraPosition.z
                }, 1000)
                .easing(TWEEN.Easing.Quadratic.Out)
                .start();
            
            new TWEEN.Tween(camera.rotation)
                .to({
                    x: originalCameraRotation.x,
                    y: originalCameraRotation.y,
                    z: originalCameraRotation.z
                }, 1000)
                .easing(TWEEN.Easing.Quadratic.Out)
                .onComplete(() => {
                    // Reativar controles após a animação
                    isAnimating = false;
                    lastMoveTime = 0; // Resetar o tempo do último movimento para permitir movimento imediato
                })
                .start();
            
            applyDifficulty();
            playerPosition = { x: 7, y: 0 };
            playerDirection = 0;
            lastMoveTime = 0;
            
            // Resetar a posição do modelo do sapo
            if (player) {
                if (!scene.children.includes(player)) {
                    scene.add(player);
                }
                player.visible = true;
                player.position.set(
                    (playerPosition.x - Math.floor(config.gridSize / 2)) * config.cellSize,
                    0,
                    playerPosition.y * config.cellSize
                );
                player.rotation.y = getRotationForDirection(playerDirection);
            }
            
            // Atualizar a posição do jogador sem animação
            updatePlayerPosition(false, false);
            isAnimating = false;
        }, 500);
        //resetScene();
    });
}

// Função para reiniciar o jogador após uma colisão com veículo
function resetPlayerAfterCollision() {
    const deathPosition = {
        x: player.position.x,
        z: player.position.z
    };
    
    // Criar efeito de explosão
    createExplosionEffect(deathPosition.x, deathPosition.z);
    
    // Chamar a função de morte
    handlePlayerDeath(deathPosition);
}

// Função para reiniciar o jogador após cair na água
function resetPlayerAfterWaterCollision() {
    const deathPosition = {
        x: player.position.x,
        z: player.position.z
    };
    
    // Criar efeito de splash
    createWaterSplash(deathPosition.x, deathPosition.z);
    
    // Chamar a função de morte
    handlePlayerDeath(deathPosition);
}

// Função para criar efeito de explosão
function createExplosionEffect(x, z) {
    const particleCount = 30;
    const particles = new THREE.Group();
    
    for (let i = 0; i < particleCount; i++) {
        const geometry = new THREE.SphereGeometry(0.1, 8, 8);
        const material = new THREE.MeshBasicMaterial({
            color: Math.random() > 0.5 ? 0xff4500 : 0xff8c00
        });
        
        const particle = new THREE.Mesh(geometry, material);
        particle.position.set(x, 0.5, z);
        
        // Velocidade e direção aleatória
        particle.userData.velocity = {
            x: (Math.random() - 0.5) * 0.2,
            y: Math.random() * 0.2,
            z: (Math.random() - 0.5) * 0.2
        };
        
        particles.add(particle);
    }
    
    scene.add(particles);
    
    // Animar partículas
    const startTime = Date.now();
    const duration = 1000; // 1 segundo
    
    function animateParticles() {
        const elapsed = Date.now() - startTime;
        
        if (elapsed < duration) {
            particles.children.forEach(particle => {
                particle.position.x += particle.userData.velocity.x;
                particle.position.y += particle.userData.velocity.y;
                particle.position.z += particle.userData.velocity.z;
                
                // Simular gravidade
                particle.userData.velocity.y -= 0.01;
                
                // Diminuir tamanho gradualmente
                particle.scale.multiplyScalar(0.95);
            });
            
            requestAnimationFrame(animateParticles);
        } else {
            scene.remove(particles);
        }
    }
    
    animateParticles();
}

// Função para criar efeito de splash na água
function createWaterSplash(x, z) {
    const particleCount = 40;
    const particles = new THREE.Group();
    
    for (let i = 0; i < particleCount; i++) {
        const geometry = new THREE.SphereGeometry(0.08, 8, 8);
        const material = new THREE.MeshPhongMaterial({
            color: 0x2389da,
            transparent: true,
            opacity: 0.8,
            shininess: 100
        });
        
        const particle = new THREE.Mesh(geometry, material);
        particle.position.set(x, 0, z);
        
        // Velocidade e direção aleatória em formato de cone
        const angle = (Math.random() * Math.PI * 2);
        const speed = 0.1 + Math.random() * 0.1;
        particle.userData.velocity = {
            x: Math.cos(angle) * speed,
            y: 0.2 + Math.random() * 0.1,
            z: Math.sin(angle) * speed
        };
        
        particles.add(particle);
    }
    
    scene.add(particles);
    
    // Animar partículas
    const startTime = Date.now();
    const duration = 1200; // 1.2 segundos
    
    function animateParticles() {
        const elapsed = Date.now() - startTime;
        
        if (elapsed < duration) {
            particles.children.forEach(particle => {
                particle.position.x += particle.userData.velocity.x;
                particle.position.y += particle.userData.velocity.y;
                particle.position.z += particle.userData.velocity.z;
                
                // Simular gravidade
                particle.userData.velocity.y -= 0.015;
                
                // Diminuir opacidade gradualmente
                if (particle.material.opacity > 0) {
                    particle.material.opacity -= 0.02;
                }
            });
            
            requestAnimationFrame(animateParticles);
        } else {
            scene.remove(particles);
        }
    }
    
    animateParticles();
}

// Função para lidar com vitória do jogador
function handlePlayerWin() {
    updateScore(currentLevel * 100); // Adiciona pontos baseados no nível atual
    // Evita múltiplos menus de vitória
    if (document.getElementById('win-menu-overlay')) return;
    isAnimating = true;
    // Criar overlay de fade
    const fadeOverlay = document.createElement('div');
    fadeOverlay.id = 'win-menu-overlay';
    fadeOverlay.style.position = 'fixed';
    fadeOverlay.style.top = '0';
    fadeOverlay.style.left = '0';
    fadeOverlay.style.width = '100%';
    fadeOverlay.style.height = '100%';
    fadeOverlay.style.backgroundColor = 'rgba(0, 0, 0, 0)';
    fadeOverlay.style.transition = 'background-color 1s ease-in-out';
    fadeOverlay.style.zIndex = '999';
    document.body.appendChild(fadeOverlay);
    // Criar e mostrar o menu de vitória
    const winMenu = document.createElement('div');
    winMenu.style.position = 'fixed';
    winMenu.style.top = '50%';
    winMenu.style.left = '50%';
    winMenu.style.transform = 'translate(-50%, -50%) scale(0.8)';
    winMenu.style.background = 'rgba(0, 0, 0, 0.9)';
    winMenu.style.padding = '30px';
    winMenu.style.borderRadius = '15px';
    winMenu.style.textAlign = 'center';
    winMenu.style.zIndex = '1000';
    winMenu.style.opacity = '0';
    winMenu.style.transition = 'all 0.5s ease-out';
    winMenu.style.boxShadow = '0 0 20px rgba(0, 0, 0, 0.5)';
    winMenu.style.border = '2px solid rgba(255, 255, 255, 0.1)';
    const winMessage = document.createElement('h2');
    winMessage.textContent = 'Nível concluído!';
    winMessage.style.color = '#44ff44';
    winMessage.style.marginBottom = '20px';
    winMessage.style.fontSize = '36px';
    winMessage.style.textShadow = '0 0 10px rgba(68, 255, 68, 0.5)';
    winMessage.style.fontFamily = "'Playgum', sans-serif";
    const scoreDisplay = document.createElement('div');
    scoreDisplay.style.color = '#ffffff';
    scoreDisplay.style.marginBottom = '30px';
    scoreDisplay.style.fontSize = '24px';
    scoreDisplay.innerHTML = `Pontuação Atual: ${currentScore}<br>Recorde: ${highScore}`;
    const restartButton = document.createElement('button');
    restartButton.textContent = 'Próximo Nível';
    restartButton.style.padding = '15px 30px';
    restartButton.style.fontSize = '18px';
    restartButton.style.cursor = 'pointer';
    restartButton.style.backgroundColor = '#4CAF50';
    restartButton.style.color = 'white';
    restartButton.style.border = 'none';
    restartButton.style.borderRadius = '8px';
    restartButton.style.transition = 'all 0.3s ease';
    restartButton.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.2)';
    restartButton.onmouseover = () => {
        restartButton.style.backgroundColor = '#45a049';
        restartButton.style.transform = 'scale(1.05)';
    };
    restartButton.onmouseout = () => {
        restartButton.style.backgroundColor = '#4CAF50';
        restartButton.style.transform = 'scale(1)';
    };
    winMenu.appendChild(winMessage);
    winMenu.appendChild(scoreDisplay);
    winMenu.appendChild(restartButton);
    document.body.appendChild(winMenu);
    setTimeout(() => {
        fadeOverlay.style.backgroundColor = 'rgba(0, 0, 0, 0.7)';
        winMenu.style.opacity = '1';
        winMenu.style.transform = 'translate(-50%, -50%) scale(1)';
    }, 500);
    restartButton.addEventListener('click', () => {
        winMenu.style.opacity = '0';
        winMenu.style.transform = 'translate(-50%, -50%) scale(0.8)';
        fadeOverlay.style.backgroundColor = 'rgba(0, 0, 0, 0)';
        setTimeout(() => {
            if (winMenu.parentNode) winMenu.parentNode.removeChild(winMenu);
            if (fadeOverlay.parentNode) fadeOverlay.parentNode.removeChild(fadeOverlay);
            // Incrementar o nível e adicionar pontos mantendo a pontuação anterior
            currentLevel++;
            applyDifficulty();
            updateLevelPanel();
            updateScorePanel();
            playerPosition = { x: 7, y: 0 };
            playerDirection = 0;
            lastMoveTime = 0;
            if (player) {
                if (!scene.children.includes(player)) {
                    scene.add(player);
                }
                player.visible = true;
                player.position.set(
                    (playerPosition.x - Math.floor(config.gridSize / 2)) * config.cellSize,
                    0,
                    playerPosition.y * config.cellSize
                );
                player.rotation.y = getRotationForDirection(playerDirection);
            }
            updatePlayerPosition(false, false);
            isAnimating = false;
        }, 500);
        //resetScene();
    });
}

// Ajuste de dificuldade baseado no nível
function applyDifficulty() {
    // Aumenta a velocidade dos veículos a cada nível
    config.baseVehicleSpeed = 2.5 + (currentLevel - 1) * 0.8; // Aumento mais significativo da velocidade
    config.vehicleInterval = Math.max(2000, 12000 - (currentLevel - 1) * 1500); // Reduz o intervalo entre veículos mais rapidamente
    
    // Ajuste para troncos
    logConfig.speed = 0.03 + (currentLevel - 1) * 0.015; // Aumento mais significativo da velocidade dos troncos
    logConfig.interval = Math.max(500, 3000 - (currentLevel - 1) * 500); // Reduz o intervalo entre troncos mais rapidamente
    
    // Ajuste do tamanho dos troncos (torná-los menores em níveis mais altos)
    logConfig.minLength = Math.max(1, 3 - Math.floor(currentLevel / 2));
    logConfig.maxLength = Math.max(2, 5 - Math.floor(currentLevel / 2));
    
    // Ajuste da probabilidade de veículos maiores
    config.vehicleTypes.forEach(vehicle => {
        if (vehicle.size >= 3) { // Veículos maiores
            vehicle.probability = Math.min(0.15, vehicle.probability + (currentLevel - 1) * 0.02);
        } else { // Veículos menores
            vehicle.probability = Math.max(0.05, vehicle.probability - (currentLevel - 1) * 0.01);
        }
    });
    
    // Ajuste do tempo de preparação e aterrissagem do sapo
    config.preparationTime = Math.max(10, 20 - (currentLevel - 1) * 2);
    config.landingTime = Math.max(5, 10 - (currentLevel - 1));
    
    // Ajuste da altura do pulo (tornar mais preciso em níveis mais altos)
    config.jumpHeight = Math.max(0.5, 0.7 - (currentLevel - 1) * 0.05);
    
    // Ajuste do delay entre movimentos
    moveDelay = Math.max(100, 300 - (currentLevel - 1) * 20);
    
    // Ajuste da densidade de decorações (tornar o jogo mais desafiador)
    config.decorationDensity = Math.min(0.5, 0.3 + (currentLevel - 1) * 0.05);
    
    // Ajuste da probabilidade de barreiras
    config.barrierProbability = Math.min(0.9, 0.7 + (currentLevel - 1) * 0.05);
    
    // Ajuste da velocidade de rotação
    config.rotationDuration = Math.max(10, 20 - (currentLevel - 1) * 2);
    
    // Ajuste da velocidade de animação
    config.animationDuration = Math.max(30, 60 - (currentLevel - 1) * 5);
    
    // Atualizar a interface para mostrar as mudanças de dificuldade
    updateLevelPanel();
    
    // Log das mudanças de dificuldade para debug
    console.log(`Nível ${currentLevel} - Dificuldade ajustada:
        Velocidade dos veículos: ${config.baseVehicleSpeed}
        Intervalo entre veículos: ${config.vehicleInterval}
        Velocidade dos troncos: ${logConfig.speed}
        Intervalo entre troncos: ${logConfig.interval}
        Tempo de preparação: ${config.preparationTime}
        Tempo de aterrissagem: ${config.landingTime}
        Altura do pulo: ${config.jumpHeight}
        Delay entre movimentos: ${moveDelay}
        Densidade de decorações: ${config.decorationDensity}
        Probabilidade de barreiras: ${config.barrierProbability}
        Duração da rotação: ${config.rotationDuration}
        Duração da animação: ${config.animationDuration}
    `);
}

// Função para atualizar o painel de nível
function updateLevelPanel() {
    let levelPanel = document.getElementById('level-panel');
    if (!levelPanel) {
        levelPanel = document.createElement('div');
        levelPanel.id = 'level-panel';
        levelPanel.style.position = 'absolute';
        levelPanel.style.top = '10px';
        levelPanel.style.left = '10px';
        levelPanel.style.backgroundColor = 'rgba(0, 0, 0, 0.7)';
        levelPanel.style.color = 'white';
        levelPanel.style.padding = '10px';
        levelPanel.style.borderRadius = '5px';
        levelPanel.style.fontFamily = 'Arial, sans-serif';
        levelPanel.style.fontSize = '18px';
        levelPanel.style.fontWeight = 'bold';
        document.body.appendChild(levelPanel);
    }
    levelPanel.textContent = `Nível: ${currentLevel}`;
}

// Inicializar o painel de nível quando o jogo carregar
window.addEventListener('load', function() {
    updateLevelPanel();
    updateScorePanel();
});

// Função para atualizar a pontuação
function updateScore(points) {
    // Adiciona os novos pontos à pontuação atual
    currentScore = currentScore + 1;
    // Atualiza o recorde se necessário
    if (currentScore > highScore) {
        highScore = currentScore;
    }
    updateScorePanel();
}

// Função para atualizar o painel de pontuação
function updateScorePanel() {
    let scorePanel = document.getElementById('score-panel');
    if (!scorePanel) {
        scorePanel = document.createElement('div');
        scorePanel.id = 'score-panel';
        scorePanel.style.position = 'absolute';
        // Alinhar à esquerda, logo abaixo do painel de nível
        scorePanel.style.top = '50px'; // Espaço após o painel de nível
        scorePanel.style.left = '10px';
        scorePanel.style.backgroundColor = 'rgba(0, 0, 0, 0.7)';
        scorePanel.style.color = 'white';
        scorePanel.style.padding = '10px';
        scorePanel.style.borderRadius = '5px';
        scorePanel.style.fontFamily = 'Arial, sans-serif';
        scorePanel.style.fontSize = '18px';
        scorePanel.style.fontWeight = 'bold';
        document.body.appendChild(scorePanel);
    } else {
        // Se já existe, só garantir que está na posição correta
        scorePanel.style.top = '50px';
        scorePanel.style.left = '10px';
        scorePanel.style.right = '';
    }
    scorePanel.innerHTML = `Pontuação: ${currentScore}<br>Recorde: ${highScore}`;
}

// Adicionar event listener para alternar câmera
document.addEventListener('keydown', function(event) {
    if (event.code === 'KeyC') {
        if (activeCamera === perspectiveCamera) {
            // Sincronizar posição e direção
            orthographicCamera.position.copy(perspectiveCamera.position);
            orthographicCamera.rotation.copy(perspectiveCamera.rotation);
            activeCamera = orthographicCamera;
        } else {
            perspectiveCamera.position.copy(orthographicCamera.position);
            perspectiveCamera.rotation.copy(orthographicCamera.rotation);
            activeCamera = perspectiveCamera;
        }
    }
});

// Atualize ou adicione esta função:
function updateVehicleHeadlights() {
    // Encontrar os 2 veículos mais próximos do jogador
    const playerPos = player ? player.position : { x: 0, z: 0 };
    const sortedVehicles = vehicles.slice().sort((a, b) => {
        const da = Math.abs(a.mesh.position.x - playerPos.x) + Math.abs(a.mesh.position.z - playerPos.z);
        const db = Math.abs(b.mesh.position.x - playerPos.x) + Math.abs(b.mesh.position.z - playerPos.z);
        return da - db;
    });
    // Ativar faróis só nos 2 mais próximos
    for (let i = 0; i < vehicles.length; i++) {
        const mesh = vehicles[i].mesh;
        mesh.traverse(obj => {
            if (obj.isSpotLight) {
                obj.visible = i < 2;
            }
        });
    }
}
