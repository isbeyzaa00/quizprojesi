
const quizData = [
    {
        question: "Rüya Giyim'in dijital arayüzünde kullanılan temel yerleşim disiplini hangisidir?",
        options: ["Floats", "Tables", "Flexbox", "Inline-block"],
        correct: "Flexbox",
        point: 25
    },
    {
        question: "JavaScript'te bir değişkenin değerini değiştiremediğimiz tanımlama türü hangisidir?",
        options: ["var", "let", "const", "set"],
        correct: "const",
        point: 25
    },
    {
        question: "Aşağıdakilerden hangisi bir CSS 3D transform özelliğidir?",
        options: ["rotateY", "color", "font-weight", "display"],
        correct: "rotateY",
        point: 25
    },
    {
        question: "DOM manipülasyonu ile bir öğenin içeriğini değiştirmek için ne kullanılır?",
        options: ["src", "innerHTML", "href", "alt"],
        correct: "innerHTML",
        point: 25
    }
];

let currentQuestionIndex = 0; // 
let totalScore = 0;

// Element Seçiciler 
const startBtn = document.getElementById('start-btn');
const quizScreen = document.getElementById('quiz-screen');
const startScreen = document.getElementById('start-screen');
const resultScreen = document.getElementById('result-screen');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const scoreText = document.getElementById('score-text');

// Akış Kontrolü: Sınavı Başlatma 
startBtn.addEventListener('click', () => {
    startScreen.classList.add('hidden'); // Giriş ekranını kapat
    quizScreen.classList.remove('hidden'); // Soru ekranını aç
    loadQuestion();
});

// Dinamik Soru Yükleme 
function loadQuestion() {
    const currentQuestion = quizData[currentQuestionIndex];
    questionText.innerText = currentQuestion.question;
    optionsContainer.innerHTML = ''; // Eski seçenekleri temizle

    currentQuestion.options.forEach(option => {
        const button = document.createElement('button');
        button.innerText = option;
        button.classList.add('option-btn'); // CSS sınıfı ekle
        button.addEventListener('click', () => checkAnswer(option));
        optionsContainer.appendChild(button);
    });
}

// Puanlama ve Akış Yönetimi 
function checkAnswer(selectedOption) {
    const currentQuestion = quizData[currentQuestionIndex];
    
    if (selectedOption === currentQuestion.correct) {
        totalScore += currentQuestion.point; // Puanı topla 
    }

    currentQuestionIndex++;

    if (currentQuestionIndex < quizData.length) {
        loadQuestion(); // Sıradaki soruyu getir
    } else {
        showResults(); // Test bittiyse sonuç ekranına geç
    }
}

// Sonuç Ekranı Raporlama
function showResults() {
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    scoreText.innerText = `Toplam Skorunuz: ${totalScore}`; // Skoru raporla 
}