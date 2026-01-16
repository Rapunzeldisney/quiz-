function startGame() {
    document.getElementById('start-screen').classList.add('hidden');
    document.getElementById('main-container').classList.remove('hidden');
}

const questions = [
    // --- THE BASICS ---
    { q: "What is my favourite pet?", a: "Dog", options: ["Cat", "Dog", "Rabbit"], h: "It starts with D!" },
    { q: "What is my absolute favorite color?", a: "Blue", options: ["Pink", "Blue", "Purple"], h: "Look at the background!" },
    { q: "What is my favorite snack when I'm watching a movie?", a: "Popcorn", options: ["Chips", "Chocolate", "Popcorn"], h: "It's salty and crunchy.", w: "Don't say chocolate!" },
    { q: "What is my birth month?", a: "May", options: ["April", "May", "June"], h: "It's in the summer!", w: "Mark it on your calendar!" },
    { q: "Am I a morning person or a night owl?", a: "Night owl", options: ["Morning person", "Night owl", "None"], h: "I hate waking up early." },
    { q: "What is my favorite flower?", a: "Rose", options: ["Rose", "Tulip", "Lily"], h: "No hint"},
    { q: "Do I prefer coffee or tea?", a: "Tea", options: ["Coffee", "Tea", "None"], h: "Milk is my best friend." },
    { q: "What is my favorite season?", a: "Autumn", options: ["Summer", "Winter", "Autumn"], h: "Cozy sweaters and leaves.", w: "Not too hot, not too cold." },
    
    // --- OUR RELATIONSHIP ---
    { q: "Who said 'I love you' first?", a: "me", options: ["me", "her", "Both at once"], h: "It's you!", w: "Don't flip the script!" },
    { q: "What was our special date of the year?", a: "5-25", options: ["10-20", "5-25", "2-14"], h: "Send a text day.", w: "Test of your memory!" },
    { q: "What is my favorite nickname that you call me?", a: "Princess", options: ["Babe", "Princess", "Sweetie"], h: "It makes me feel royal.", w: "You never say it!" },
    { q: "What is my favorite thing about you?", a: "Everything", options: ["Your smile", "Everything", "Your eyes"], h: "Type... or click... everything.", w: "You idiot!" },

    // --- MY QUIRKS & PREFERENCES ---
    { q: "What is my dream job?", a: "Nurse", options: ["Doctor", "Nurse", "Artist"], h: "My study course.", w: "It looks cool." },
    { q: "What is my favorite Disney movie?", a: "Tangled", options: ["Frozen", "Cinderella", "Tangled"], h: "The girl with long hair."},
    { q: "Am I right-handed or left-handed?", a: "Right", options: ["Right", "Left", "Both"], h: "The 'normal' way.", w: "Watch my hands next time!" },
    { q: "What is my favorite ice cream flavor?", a: "Vanilla", options: ["Chocolate", "Vanilla", "Strawberry"], h: "It's white." },
    { q: "Do I prefer the beach or the mountains?", a: "mountains", options: ["Beach", "mountains", "City"], h: "Green and lively.", w: "Love." },
    { q: "What is my lucky number?", a: "1", options: ["7", "3", "1"], h: "first number.", w: "A charm!" },
    { q: "What is my favorite animal?", a: "dog", options: ["cat", "dog", "panda"], h: "Small, fluffy, and cute.", w: "You have one too!" },
    { q: "What is my favorite fruit?", a: "Mango", options: ["Apple", "Mango", "Grapes"], h: "Yellow and tropical.", w: "It's so sweet!" },
    { q: "Do I like spicy food?", a: "No", options: ["Yes", "No", "Sometimes"], h: "No!", w: "My taste buds are not brave." },
    { q: "What is my eye color?", a: "Black", options: ["Brown", "Black", "Green"], h: "Dark color.", w: "Your life without me!" },
    { q: "What is the first thing I do when I wake up?", a: "Check phone", options: ["Drink water", "Check phone", "Go back to sleep"], h: "Looking for your message!" },

    // --- DEEPER & FUTURE ---
    { q: "Am I 'Cry Baby' or 'Stone Cold'?", a: "Cry baby", options: ["Cry baby", "Stone Cold", "In between"], h: "I cry at movies.", w: "You are my tissue box!" },
    { q: "Do I prefer 'City Lights' or 'Starry Nights'?", a: "Starry Nights", options: ["City Lights", "Starry Nights", "None"], h: "Much more romantic.", w: "City is too loud." },
    { q: "What am I most afraid of?", a: "Spiders", options: ["Heights", "Spiders", "Darkness"], h: "8 legs of terror.", w: "Protect me!" },
    { q: "How many kids do I want one day?", a: "2", options: ["1", "2", "3"], h: "A pair!", w: "A perfect little family." },
    { q: "Do I prefer 'Action Movies' or 'Rom-Coms' or 'Horror'?", a: "Rom-coms", options: ["Action", "Horror", "Rom-coms"], h: "Hopeless romantic.", w: "I want happy endings!" },
    { q: "What is my secret talent?", a: "Singing", options: ["Cooking", "Singing", "Dancing"], h: "I'm a hidden star.", w: "I only sing for you." },
    { q: "What makes me feel most loved by you?", a: "Voice messages", options: ["Gifts", "Voice messages", "Flowers"], h: "Hearing your feelings." },
    { q: "Where do I want us to live one day?", a: "Home", options: ["Apartment", "Home", "Villa"], h: "Anywhere.", w: "Rainy but cozy." },
    { q: "What is my favorite type of music?", a: "Love", options: ["Pop", "Rock", "Love"], h: "Catchy and romance.", w: "Anything I can dance to!" },
    { q: "How do I take my tea?", a: "With milk", options: ["Black", "With lemon", "With milk"], h: "None." },
    { q: "What is my most used emoji?", a: "kiss", options: ["Smiley", "Heart", "kiss"], h: "Sent 24/7.", w: "Full of love." },
    { q: "Do you love me the most?", a: "Yes", options: ["Yes", "Maybe", "No"], h: "Only one right answer.", w: "IF YOU SAY NO, IT'S GAME OVER!" }
];
let currentQ = 0;
let score = 0;
let history = [];

function loadQuestion() {
    if (currentQ < questions.length) {
        document.querySelector('.q-count').innerText = `Step ${currentQ + 1} of ${questions.length}`;
        document.getElementById('question-text').innerText = questions[currentQ].q;
        
        const container = document.getElementById('options-container');
        container.innerHTML = ''; // Clear old buttons
        
        questions[currentQ].options.forEach(opt => {
            const btn = document.createElement('button');
            btn.innerText = opt;
            btn.classList.add('option-btn');
            btn.onclick = () => selectOption(opt);
            container.appendChild(btn);
        });

        document.getElementById('hint-display').classList.add('hidden');
        document.getElementById('warning-box').classList.add('hidden');
    } else {
        showFinalResults();
    }
}

function selectOption(selected) {
    const correct = questions[currentQ].a;
    const isCorrect = (selected === correct);
    
    // Find all buttons and the one he clicked
    const buttons = document.querySelectorAll('.option-btn');
    
    // Disable all buttons so he can't click twice
    buttons.forEach(btn => {
        btn.style.pointerEvents = 'none';
        if (btn.innerText === selected) {
            // If he's right, turn it green. If wrong, turn it red!
            btn.style.backgroundColor = isCorrect ? "#98fb98" : "#ffcccb";
            btn.style.borderColor = isCorrect ? "#2e8b57" : "#ff0000";
            
            // Show a little pop-up message
            if (!isCorrect) {
                const warnBox = document.getElementById('warning-box');
                warnBox.innerText = "❌ That's not it! (I'll tell you the truth later...)";
                warnBox.classList.remove('hidden');
            }
        }
    });

    if(isCorrect) score++;

    // Save the history for the final result screen
    history.push({ 
        q: questions[currentQ].q, 
        u: selected, 
        c: correct, 
        correct: isCorrect 
    });

    // Wait 1.5 seconds so he can see the color change, then go to next Q
    setTimeout(() => {
        currentQ++;
        loadQuestion();
    }, 1500);
}

function showHint() {
    const currentQuestion = questions[currentQ];
    const hintDisplay = document.getElementById('hint-display');
    const warningBox = document.getElementById('warning-box');

    // Show hint if it exists
    if (currentQuestion.h) {
        hintDisplay.innerText = "💡 " + currentQuestion.h;
        hintDisplay.classList.remove('hidden');
    } else {
        hintDisplay.classList.add('hidden');
    }

    // Show warning ONLY if it exists and isn't empty
    if (currentQuestion.w) {
        warningBox.innerText = "🎀 " + currentQuestion.w;
        warningBox.classList.remove('hidden');
    } else {
        warningBox.classList.add('hidden');
    }
}

function showFinalResults() {
    let summary = history.map(item => `
        <div style="border-bottom: 2px solid #f0f7ff; padding: 10px; text-align: left;">
            <p style="margin:0"><strong>Q:</strong> ${item.q}</p>
            <p><strong>You chose:</strong> ${item.u} ${item.correct ? '✅' : '❌'}</p>
            ${!item.correct ? `<p style="color:#4a90e2"><strong>Truth:</strong> ${item.c}</p>` : ''}
        </div>`).join('');

    let report = `Babe, I got ${score} out of ${questions.length}!`;

    document.getElementById('main-container').innerHTML = `
        <h1>Results! ✨</h1>
        <p>You got <strong>${score} / ${questions.length}</strong></p>
        <div style="height: 250px; overflow-y: auto; margin: 20px 0;">${summary}</div>
        <button onclick="location.reload()" class="btn-main">Restart</button>`;
}
loadQuestion();