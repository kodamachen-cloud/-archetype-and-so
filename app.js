import { questions, archetypes } from './data.js';

let currentStep = 0;
let userScores = {
    philosophical: 0,
    writing: 0,
    ontological: 0,
    aesthetic: 0
};

const screens = {
    start: document.getElementById('start-screen'),
    quiz: document.getElementById('quiz-screen'),
    result: document.getElementById('result-screen')
};

const progressBar = document.getElementById('progress-bar');
const progressText = document.getElementById('progress-text');
const categoryLabel = document.getElementById('category-label');
const questionText = document.getElementById('question-text');
const optionsGrid = document.getElementById('options-grid');

let radarChart = null;

function init() {
    lucide.createIcons();
    document.getElementById('start-btn').addEventListener('click', startQuiz);
}

function startQuiz() {
    gsap.to(screens.start, {
        opacity: 0,
        y: -10,
        duration: 0.8,
        ease: "power2.inOut",
        onComplete: () => {
            screens.start.classList.add('hidden');
            screens.quiz.classList.remove('hidden');
            gsap.fromTo(screens.quiz, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 1.2, ease: "power2.out" });
            renderQuestion();
        }
    });
}

function renderQuestion() {
    const q = questions[currentStep];
    
    const progress = ((currentStep + 1) / questions.length) * 100;
    progressBar.style.width = `${progress}%`;
    progressText.innerText = `${String(currentStep + 1).padStart(2, '0')} / ${questions.length}`;
    categoryLabel.innerText = q.category;

    gsap.to(questionText, { opacity: 0, y: 5, duration: 0.3, onComplete: () => {
        questionText.innerText = q.text;
        gsap.to(questionText, { opacity: 1, y: 0, duration: 0.6 });
    }});

    optionsGrid.innerHTML = '';
    q.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.innerText = opt.text;
        btn.onclick = () => handleAnswer(opt.scores);
        optionsGrid.appendChild(btn);
        
        gsap.fromTo(btn, 
            { opacity: 0, y: 10 }, 
            { opacity: 1, y: 0, duration: 0.8, delay: idx * 0.1, ease: "power2.out" }
        );
    });
}

function handleAnswer(scores) {
    for (let key in scores) {
        userScores[key] += scores[key];
    }

    if (currentStep < questions.length - 1) {
        currentStep++;
        renderQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    gsap.to(screens.quiz, {
        opacity: 0,
        y: -10,
        duration: 0.8,
        onComplete: () => {
            screens.quiz.classList.add('hidden');
            screens.result.classList.remove('hidden');
            calculateAndDisplayResult();
            lucide.createIcons();
        }
    });
}

function calculateAndDisplayResult() {
    const topCategory = Object.keys(userScores).reduce((a, b) => userScores[a] > userScores[b] ? a : b);
    const result = archetypes[topCategory];

    document.getElementById('result-title').innerText = result.title;
    document.getElementById('result-desc').innerText = result.description;
    document.getElementById('result-ontology').innerText = result.ontology;
    

    document.getElementById('rep-name').innerText = result.representative;
    document.getElementById('rep-quote').innerText = `“ ${result.quote} ”`;

    renderRadarChart();

    gsap.fromTo("#result-card", 
        { opacity: 0, y: 20 }, 
        { opacity: 1, y: 0, duration: 1.5, ease: "power3.out" }
    );
}

function renderRadarChart() {
    const ctx = document.getElementById('scoreRadarChart').getContext('2d');
    
    const dataValues = [
        userScores.philosophical,
        userScores.writing,
        userScores.ontological,
        userScores.aesthetic
    ];

    if (radarChart) radarChart.destroy();

    radarChart = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['哲学深度', '文学表现', '本体感知', '审美直觉'],
            datasets: [{
                label: '坐标分布',
                data: dataValues,
                backgroundColor: 'rgba(173, 181, 189, 0.15)',
                borderColor: 'rgba(108, 117, 125, 0.6)',
                borderWidth: 1.5,
                pointBackgroundColor: '#343A40',
                pointBorderColor: '#fff',
                pointRadius: 2,
                lineTension: 0.4
            }]
        },
        options: {
            scales: {
                r: {
                    angleLines: { display: false },
                    grid: { color: 'rgba(222, 226, 230, 0.5)' },
                    ticks: { display: false, stepSize: 5 },
                    pointLabels: {
                        color: '#ADB5BD',
                        font: { size: 10, family: 'Inter', weight: '300' },
                        padding: 20
                    },
                    suggestedMin: 0,
                    suggestedMax: 15
                }
            },
            plugins: {
                legend: { display: false }
            },
            animation: {
                duration: 2500,
                easing: 'easeOutQuart'
            }
        }
    });
}

window.addEventListener('DOMContentLoaded', init);
