// Estado da aplicação
const state = {
    currentDay: 'segunda',
    workouts: {}
};

// Inicializar dias da semana
const DAYS = {
    segunda: 'Segunda-feira',
    terca: 'Terça-feira',
    quarta: 'Quarta-feira',
    quinta: 'Quinta-feira',
    sexta: 'Sexta-feira',
    sabado: 'Sábado',
    domingo: 'Domingo'
};

// Inicializar aplicação
document.addEventListener('DOMContentLoaded', () => {
    loadFromLocalStorage();
    setupEventListeners();
    renderExercises();
});

// Setup dos event listeners
function setupEventListeners() {
    // Botões dos dias
    document.querySelectorAll('.day-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.day-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            state.currentDay = e.target.dataset.day;
            updateDayTitle();
            renderExercises();
        });
    });

    // Formulário de exercício
    document.getElementById('exerciseForm').addEventListener('submit', (e) => {
        e.preventDefault();
        addExercise();
    });

    // Botão limpar tudo
    document.querySelector('.btn-clear-all').addEventListener('click', clearAllWorkouts);
}

// Atualizar título do dia
function updateDayTitle() {
    const dayTitle = DAYS[state.currentDay];
    document.getElementById('dayTitle').textContent = dayTitle;
}

// Adicionar exercício
function addExercise() {
    const name = document.getElementById('exerciseName').value.trim();
    const sets = parseInt(document.getElementById('sets').value);
    const reps = parseInt(document.getElementById('reps').value);

    if (!name || sets < 1 || reps < 1) {
        alert('Preencha todos os campos corretamente!');
        return;
    }

    // Inicializar array do dia se não existir
    if (!state.workouts[state.currentDay]) {
        state.workouts[state.currentDay] = [];
    }

    // Adicionar exercício
    const exercise = {
        id: Date.now(),
        name,
        sets,
        reps,
        createdAt: new Date().toLocaleTimeString('pt-BR', { 
            hour: '2-digit', 
            minute: '2-digit' 
        })
    };

    state.workouts[state.currentDay].push(exercise);

    // Limpar formulário
    document.getElementById('exerciseForm').reset();
    document.getElementById('sets').value = '3';
    document.getElementById('reps').value = '10';

    // Atualizar UI
    renderExercises();
    saveToLocalStorage();

    // Feedback visual
    showSuccess('✅ Exercício adicionado com sucesso!');
}

// Renderizar lista de exercícios
function renderExercises() {
    const container = document.getElementById('exercisesList');
    const exercises = state.workouts[state.currentDay] || [];

    if (exercises.length === 0) {
        container.innerHTML = '<p class="empty-state">Nenhum exercício adicionado. Adicione um abaixo! 👇</p>';
        return;
    }

    container.innerHTML = exercises.map(exercise => `
        <div class="exercise-card">
            <div class="exercise-info">
                <h3>${exercise.name}</h3>
                <div class="exercise-details">
                    <div class="detail">
                        <span class="detail-label">Séries:</span>
                        <span>${exercise.sets}</span>
                    </div>
                    <div class="detail">
                        <span class="detail-label">Repetições:</span>
                        <span>${exercise.reps}</span>
                    </div>
                    <div class="detail">
                        <span class="detail-label">Adicionado:</span>
                        <span>${exercise.createdAt}</span>
                    </div>
                </div>
            </div>
            <div class="exercise-actions">
                <button class="btn-delete" onclick="deleteExercise(${exercise.id})">
                    🗑️ Deletar
                </button>
            </div>
        </div>
    `).join('');
}

// Deletar exercício
function deleteExercise(id) {
    const exercises = state.workouts[state.currentDay];
    if (!exercises) return;

    state.workouts[state.currentDay] = exercises.filter(ex => ex.id !== id);
    renderExercises();
    saveToLocalStorage();
    showSuccess('❌ Exercício removido!');
}

// Limpar todos os treinos
function clearAllWorkouts() {
    if (confirm('Tem certeza que deseja apagar todos os treinos? 🤔')) {
        state.workouts = {};
        renderExercises();
        saveToLocalStorage();
        showSuccess('🗑️ Todos os treinos foram apagados!');
    }
}

// Local Storage
function saveToLocalStorage() {
    localStorage.setItem('workouts', JSON.stringify(state.workouts));
}

function loadFromLocalStorage() {
    const saved = localStorage.getItem('workouts');
    if (saved) {
        state.workouts = JSON.parse(saved);
    }
}

// Notificação de sucesso
function showSuccess(message) {
    // Criar elemento temporário de notificação
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #4ECDC4, #95E1D3);
        color: #1A1A2E;
        padding: 15px 25px;
        border-radius: 8px;
        font-weight: 600;
        z-index: 9999;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Animações CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
