// HTML elementlerine ulaşıyoruz
const form = document.getElementById('add-enemy-form');
const enemyNameInput = document.getElementById('enemy-name');
const enemyHpInput = document.getElementById('enemy-hp');
const enemyStressInput = document.getElementById('enemy-stress');
const enemyRangeInput = document.getElementById('enemy-range');
const enemyDamageInput = document.getElementById('enemy-damage');
const enemyList = document.getElementById('enemy-list');

// Tüm düşman verilerini tutacağımız dizi
let enemies = [];

// --- 1. VERİ YÖNETİMİ FONKSİYONLARI ---

function saveEnemies() {
    localStorage.setItem('daggerheartEnemies', JSON.stringify(enemies));
}

function loadEnemies() {
    const savedEnemies = localStorage.getItem('daggerheartEnemies');
    if (savedEnemies) {
        enemies = JSON.parse(savedEnemies);
    }
}

// --- 2. ARAYÜZÜ YENİLEME FONKSİYONU ---

function renderEnemies() {
    enemyList.innerHTML = '';
    enemies.forEach((enemy, index) => {
        const card = document.createElement('div');
        card.classList.add('enemy-card');
        
        card.innerHTML = `
            <div class="enemy-header">
                <div class="enemy-info">${enemy.name}</div>
                <div class="enemy-attack-info">
                    <span><strong>Menzil:</strong> ${enemy.range}</span>
                    <span><strong>Hasar:</strong> ${enemy.damage}</span>
                </div>
            </div>
            <div class="enemy-stats">
                <div class="stat-control hp-control">
                    <button class="hp-minus">-</button>
                    <span>HP: <span class="current-hp">${enemy.currentHp}</span> / ${enemy.maxHp}</span>
                    <button class="hp-plus">+</button>
                </div>
                <div class="stat-control stress-control">
                    <button class="stress-minus">-</button>
                    <span>Stres: <span class="current-stress">${enemy.currentStress}</span> / ${enemy.maxStress}</span>
                    <button class="stress-plus">+</button>
                </div>
                <button class="remove-btn">Sil</button>
            </div>
        `;

        enemyList.appendChild(card);

        // Buton olaylarını bağlıyoruz
        card.querySelector('.hp-minus').addEventListener('click', () => {
            if (enemies[index].currentHp > 0) {
                enemies[index].currentHp--;
                saveAndRender();
            }
        });
        card.querySelector('.hp-plus').addEventListener('click', () => {
            if (enemies[index].currentHp < enemies[index].maxHp) {
                enemies[index].currentHp++;
                saveAndRender();
            }
        });
        card.querySelector('.stress-minus').addEventListener('click', () => {
            if (enemies[index].currentStress > 0) {
                enemies[index].currentStress--;
                saveAndRender();
            }
        });
        card.querySelector('.stress-plus').addEventListener('click', () => {
            if (enemies[index].currentStress < enemies[index].maxStress) {
                enemies[index].currentStress++;
                saveAndRender();
            }
        });
        card.querySelector('.remove-btn').addEventListener('click', () => {
            enemies.splice(index, 1);
            saveAndRender();
        });
    });
}

function saveAndRender() {
    saveEnemies();
    renderEnemies();
}

// --- 3. OLAY DİNLEYİCİLER VE BAŞLANGIÇ ---

form.addEventListener('submit', function(event) {
    event.preventDefault();

    const newEnemy = {
        name: enemyNameInput.value,
        maxHp: parseInt(enemyHpInput.value),
        currentHp: parseInt(enemyHpInput.value),
        maxStress: parseInt(enemyStressInput.value),
        currentStress: parseInt(enemyStressInput.value),
        range: enemyRangeInput.value,
        damage: enemyDamageInput.value
    };

    enemies.push(newEnemy);
    saveAndRender();
    form.reset();
});

document.addEventListener('DOMContentLoaded', () => {
    loadEnemies();
    renderEnemies();
});