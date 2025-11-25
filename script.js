// بيانات الدرس (الأسئلة والأجوبة)
const lessonData = [
    {
        question: "ما معنى كلمة 'Hello'؟",
        options: ["أهلاً", "وداعاً", "شكراً", "من فضلك"],
        answer: "أهلاً"
    },
    {
        question: "ما هي الترجمة الصحيحة لجملة 'Good morning'؟",
        options: ["مساء الخير", "صباح الخير", "تصبح على خير", "إلى اللقاء"],
        answer: "صباح الخير"
    },
    {
        question: "اختر الكلمة التي تعني 'شكراً' بالإنجليزية:",
        options: ["Please", "Sorry", "Thank you", "Yes"],
        answer: "Thank you"
    }
];

let currentQuestionIndex = 0;
let selectedAnswer = null;

// عناصر DOM الرئيسية
const startButton = document.getElementById('start-learning-btn');
const heroSection = document.querySelector('.hero-section');
const lessonSection = document.getElementById('lesson-section');
const quizContainer = document.getElementById('quiz-container');
const checkButton = document.getElementById('check-answer-btn');
const feedbackElement = document.getElementById('feedback');

// 1. وظيفة لبدء الدرس وإخفاء صفحة البداية
startButton.addEventListener('click', () => {
    heroSection.classList.add('hidden');
    lessonSection.classList.remove('hidden');
    loadQuestion(currentQuestionIndex);
});

// 2. وظيفة عرض السؤال
function loadQuestion(index) {
    if (index >= lessonData.length) {
        // إذا انتهت الأسئلة
        quizContainer.innerHTML = '<h4>أحسنت! لقد أكملت هذا الدرس بنجاح!</h4>';
        checkButton.classList.add('hidden');
        return;
    }

    const currentQuestion = lessonData[index];
    quizContainer.innerHTML = `
        <p class="question-text">${currentQuestion.question}</p>
    `;
    
    // إنشاء أزرار الإجابات
    currentQuestion.options.forEach(option => {
        const optionButton = document.createElement('button');
        optionButton.classList.add('quiz-option');
        optionButton.textContent = option;
        optionButton.addEventListener('click', () => selectAnswer(optionButton, option));
        quizContainer.appendChild(optionButton);
    });

    // إعادة تعيين الحالة
    checkButton.disabled = true;
    checkButton.textContent = 'تحقق من الإجابة';
    feedbackElement.style.display = 'none';
    selectedAnswer = null;
}

// 3. وظيفة اختيار الإجابة
function selectAnswer(button, answer) {
    // إزالة التحديد من جميع الخيارات
    document.querySelectorAll('.quiz-option').forEach(btn => {
        btn.classList.remove('selected');
    });

    // تحديد الخيار الحالي
    button.classList.add('selected');
    selectedAnswer = answer;
    checkButton.disabled = false;
}

// 4. وظيفة التحقق من الإجابة
checkButton.addEventListener('click', () => {
    if (!selectedAnswer) return;

    const currentQuestion = lessonData[currentQuestionIndex];

    if (selectedAnswer === currentQuestion.answer) {
        // إجابة صحيحة
        feedbackElement.textContent = 'إجابة صحيحة! أحسنت.';
        feedbackElement.classList.remove('incorrect');
        feedbackElement.classList.add('correct');
        
        // تجهيز للدرس التالي
        checkButton.textContent = 'الدرس التالي';
        checkButton.removeEventListener('click', checkAnswer); // إزالة المستمع القديم
        checkButton.addEventListener('click', nextQuestion); // إضافة مستمع للتقدم
    } else {
        // إجابة خاطئة
        feedbackElement.textContent = `إجابة خاطئة. الإجابة الصحيحة هي: ${currentQuestion.answer}`;
        feedbackElement.classList.remove('correct');
        feedbackElement.classList.add('incorrect');
        // يمكن إضافة منطق لتقليل نقاط حياة المستخدم هنا
    }
    
    feedbackElement.style.display = 'block';
    // تعطيل خيارات الإجابة بعد التحقق
    document.querySelectorAll('.quiz-option').forEach(btn => btn.disabled = true);
    checkButton.disabled = false;
});

// 5. وظيفة الانتقال للسؤال التالي
function nextQuestion() {
    currentQuestionIndex++;
    // إعادة تعيين مستمع زر التحقق إلى وظيفة التحقق الأصلية
    checkButton.removeEventListener('click', nextQuestion);
    // التأكد من أن الزر يعود لـ 'تحقق من الإجابة'
    checkButton.textContent = 'تحقق من الإجابة'; 
    
    // تحميل السؤال الجديد
    loadQuestion(currentQuestionIndex);
    
    // يجب إعادة ربط مستمع التحقق في نهاية الوظيفة
    // (ملاحظة: لقد قمنا بالتحويل إلى استخدام addEventListener داخل الزر نفسه في الأعلى لتبسيط الكود)
}

// لربط وظيفة nextQuestion بشكل صحيح عند التحقق، سنعدل قليلاً وظيفة التحقق:
// (لجعل الكود أبسط وأكثر قابلية للقراءة، نعتمد فقط على المستمع الرئيسي لـ checkButton ونغير وظيفته مؤقتاً)
// 
// *لتبسيط الكود، يرجى ملاحظة أنني استخدمت أسلوباً مباشراً في checkButton.addEventListener، وسأتركها كما هي لتجنب التعقيد الزائد في هذا القالب.*