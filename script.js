// Survey State
let currentQuestion = 1;
const totalQuestions = 8;
let surveyData = {};

// Serum Database
const serumDatabase = [
    {
        id: 'retinol-renewal',
        name: 'Retinol Renewal Cell Serum',
        type: 'Retinoid-Based',
        description: 'A powerful cell-regenerating serum with encapsulated retinol that stimulates collagen production and accelerates skin cell turnover for visible anti-aging results.',
        ingredients: ['Retinol 0.5%', 'Peptide Complex', 'Hyaluronic Acid', 'Vitamin E'],
        benefits: [
            'Reduces fine lines and wrinkles',
            'Improves skin texture and tone',
            'Boosts collagen production',
            'Minimizes pores'
        ],
        price: '$65',
        priceValue: 65,
        suitableFor: {
            age: ['35-45', '45-55', 'over-55'],
            skinType: ['dry', 'normal', 'combination'],
            concerns: ['wrinkles', 'sagging', 'dullness'],
            experience: ['intermediate', 'advanced'],
            budget: ['mid-range', 'premium']
        }
    },
    {
        id: 'vitamin-c-brightening',
        name: 'Vitamin C Brightening Cell Booster',
        type: 'Antioxidant-Based',
        description: 'A potent vitamin C serum with stem cell technology that brightens skin, fades dark spots, and protects against environmental damage while promoting cellular renewal.',
        ingredients: ['Vitamin C 20%', 'Ferulic Acid', 'Plant Stem Cells', 'Niacinamide'],
        benefits: [
            'Brightens and evens skin tone',
            'Fades hyperpigmentation',
            'Protects against UV damage',
            'Boosts radiance'
        ],
        price: '$58',
        priceValue: 58,
        suitableFor: {
            age: ['25-35', '35-45', '45-55'],
            skinType: ['all'],
            concerns: ['dark-spots', 'dullness'],
            sunExposure: ['moderate', 'high'],
            budget: ['mid-range', 'premium']
        }
    },
    {
        id: 'peptide-firming',
        name: 'Advanced Peptide Firming Complex',
        type: 'Peptide-Based',
        description: 'A concentrated blend of biomimetic peptides that signal cells to produce more collagen and elastin, improving firmness and reducing sagging for a lifted appearance.',
        ingredients: ['Matrixyl 3000', 'Argireline', 'Copper Peptides', 'Ceramides'],
        benefits: [
            'Firms and lifts sagging skin',
            'Strengthens skin barrier',
            'Reduces expression lines',
            'Improves elasticity'
        ],
        price: '$89',
        priceValue: 89,
        suitableFor: {
            age: ['35-45', '45-55', 'over-55'],
            skinType: ['all'],
            concerns: ['sagging', 'wrinkles'],
            experience: ['intermediate', 'advanced'],
            budget: ['mid-range', 'premium', 'luxury']
        }
    },
    {
        id: 'hyaluronic-hydration',
        name: 'Multi-Weight Hyaluronic Hydration Serum',
        type: 'Hydration-Based',
        description: 'A multi-molecular weight hyaluronic acid serum that penetrates multiple skin layers, providing intense hydration and plumping effect while supporting cellular health.',
        ingredients: ['Hyaluronic Acid Complex', 'Glycerin', 'B5 Panthenol', 'Amino Acids'],
        benefits: [
            'Deeply hydrates all skin layers',
            'Plumps fine lines',
            'Improves skin barrier function',
            'Suitable for sensitive skin'
        ],
        price: '$42',
        priceValue: 42,
        suitableFor: {
            age: ['under-25', '25-35', '35-45'],
            skinType: ['dry', 'sensitive', 'normal', 'combination'],
            concerns: ['dehydration', 'wrinkles'],
            experience: ['beginner', 'intermediate', 'advanced'],
            budget: ['budget', 'mid-range']
        }
    },
    {
        id: 'niacinamide-balance',
        name: 'Niacinamide Cell Balance Serum',
        type: 'Multi-Functional',
        description: 'A versatile niacinamide serum that regulates sebum, minimizes pores, and improves skin texture while supporting cellular metabolism and reducing inflammation.',
        ingredients: ['Niacinamide 10%', 'Zinc PCA', 'Adenosine', 'Allantoin'],
        benefits: [
            'Minimizes enlarged pores',
            'Balances oil production',
            'Reduces inflammation',
            'Improves texture'
        ],
        price: '$28',
        priceValue: 28,
        suitableFor: {
            age: ['under-25', '25-35', '35-45'],
            skinType: ['oily', 'combination', 'sensitive'],
            concerns: ['pores', 'dullness'],
            experience: ['beginner', 'intermediate', 'advanced'],
            budget: ['budget', 'mid-range']
        }
    },
    {
        id: 'growth-factor',
        name: 'Bio-Engineered Growth Factor Serum',
        type: 'Growth Factor',
        description: 'A cutting-edge serum with bio-engineered growth factors and cytokines that communicate with skin cells to stimulate repair, regeneration, and rejuvenation at the cellular level.',
        ingredients: ['EGF', 'TGF-β', 'VEGF', 'Resveratrol'],
        benefits: [
            'Accelerates cellular regeneration',
            'Repairs damaged skin',
            'Improves all signs of aging',
            'Clinically proven results'
        ],
        price: '$185',
        priceValue: 185,
        suitableFor: {
            age: ['45-55', 'over-55'],
            skinType: ['all'],
            concerns: ['wrinkles', 'sagging', 'dark-spots', 'dullness'],
            experience: ['advanced'],
            budget: ['luxury']
        }
    },
    {
        id: 'bakuchiol-gentle',
        name: 'Gentle Bakuchiol Cell Renewal Serum',
        type: 'Natural Alternative',
        description: 'A plant-based retinol alternative with bakuchiol that provides similar anti-aging benefits without irritation, perfect for sensitive skin and beginners.',
        ingredients: ['Bakuchiol 2%', 'Squalane', 'Sea Fennel', 'Bisabolol'],
        benefits: [
            'Gentle retinol alternative',
            'Reduces fine lines naturally',
            'No irritation or sensitivity',
            'Suitable for sensitive skin'
        ],
        price: '$52',
        priceValue: 52,
        suitableFor: {
            age: ['25-35', '35-45', '45-55'],
            skinType: ['sensitive', 'dry', 'normal'],
            concerns: ['wrinkles', 'dullness'],
            experience: ['beginner', 'intermediate'],
            ingredientPref: ['natural'],
            budget: ['mid-range']
        }
    },
    {
        id: 'antioxidant-defense',
        name: 'Ultimate Antioxidant Defense Serum',
        type: 'Antioxidant Complex',
        description: 'A comprehensive antioxidant blend that protects cells from free radical damage, pollution, and UV stress while supporting skin repair and prevention.',
        ingredients: ['Resveratrol', 'CoQ10', 'Green Tea Extract', 'Astaxanthin'],
        benefits: [
            'Protects against environmental damage',
            'Prevents premature aging',
            'Neutralizes free radicals',
            'Reduces inflammation'
        ],
        price: '$72',
        priceValue: 72,
        suitableFor: {
            age: ['25-35', '35-45', '45-55'],
            skinType: ['all'],
            sunExposure: ['moderate', 'high'],
            lifestyle: ['stress', 'pollution', 'smoking'],
            budget: ['mid-range', 'premium']
        }
    },
    {
        id: 'aha-bha-renewal',
        name: 'AHA/BHA Cell Surface Renewal Serum',
        type: 'Chemical Exfoliant',
        description: 'A balanced blend of alpha and beta hydroxy acids that exfoliate dead skin cells, unclog pores, and reveal brighter, smoother skin while promoting cellular turnover.',
        ingredients: ['Glycolic Acid 7%', 'Salicylic Acid 2%', 'Lactic Acid', 'Willow Bark'],
        benefits: [
            'Exfoliates and renews skin',
            'Unclogs pores',
            'Improves texture and tone',
            'Reduces breakouts'
        ],
        price: '$35',
        priceValue: 35,
        suitableFor: {
            age: ['under-25', '25-35', '35-45'],
            skinType: ['oily', 'combination', 'normal'],
            concerns: ['pores', 'dullness'],
            experience: ['intermediate', 'advanced'],
            budget: ['budget', 'mid-range']
        }
    },
    {
        id: 'luxury-caviar',
        name: 'Luxury Caviar Cell Extract Serum',
        type: 'Luxury Bio-Active',
        description: 'An ultra-luxurious serum with caviar extract rich in omega fatty acids, proteins, and minerals that nourish cells, restore vitality, and provide comprehensive anti-aging benefits.',
        ingredients: ['Caviar Extract', 'Gold Peptides', 'Black Pearl', 'Silk Proteins'],
        benefits: [
            'Ultimate cellular nourishment',
            'Comprehensive anti-aging',
            'Luxurious texture and experience',
            'Visible transformation'
        ],
        price: '$295',
        priceValue: 295,
        suitableFor: {
            age: ['45-55', 'over-55'],
            skinType: ['dry', 'normal', 'mature'],
            concerns: ['wrinkles', 'sagging', 'dehydration', 'dullness'],
            budget: ['luxury']
        }
    }
];

// DOM Elements
const questions = document.querySelectorAll('.question');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const submitBtn = document.getElementById('submit-btn');
const progress = document.getElementById('progress');
const currentQuestionSpan = document.getElementById('current-question');
const surveyContainer = document.getElementById('survey-container');
const resultsContainer = document.getElementById('results-container');
const retakeBtn = document.getElementById('retake-btn');

// Initialize
function init() {
    updateProgress();
    setupEventListeners();
}

// Event Listeners
function setupEventListeners() {
    nextBtn.addEventListener('click', handleNext);
    prevBtn.addEventListener('click', handlePrev);
    submitBtn.addEventListener('click', handleSubmit);
    retakeBtn.addEventListener('click', retakeSurvey);

    // Add change listeners to all inputs
    const allInputs = document.querySelectorAll('input[type="radio"], input[type="checkbox"]');
    allInputs.forEach(input => {
        input.addEventListener('change', () => {
            updateProgress();
        });
    });
}

// Navigation Handlers
function handleNext() {
    if (!validateCurrentQuestion()) {
        alert('Please select an answer before continuing.');
        return;
    }

    saveCurrentAnswer();

    if (currentQuestion < totalQuestions) {
        currentQuestion++;
        showQuestion(currentQuestion);
        updateProgress();
    }
}

function handlePrev() {
    if (currentQuestion > 1) {
        currentQuestion--;
        showQuestion(currentQuestion);
        updateProgress();
    }
}

function handleSubmit() {
    if (!validateCurrentQuestion()) {
        alert('Please select an answer before submitting.');
        return;
    }

    saveCurrentAnswer();
    calculateRecommendations();
}

// Question Display
function showQuestion(questionNum) {
    questions.forEach(q => q.classList.remove('active'));
    questions[questionNum - 1].classList.add('active');

    // Update button visibility
    prevBtn.style.display = questionNum === 1 ? 'none' : 'block';
    nextBtn.style.display = questionNum === totalQuestions ? 'none' : 'block';
    submitBtn.style.display = questionNum === totalQuestions ? 'block' : 'none';

    currentQuestionSpan.textContent = questionNum;
}

// Validation
function validateCurrentQuestion() {
    const currentQ = questions[currentQuestion - 1];
    const radioInputs = currentQ.querySelectorAll('input[type="radio"]');
    const checkboxInputs = currentQ.querySelectorAll('input[type="checkbox"]');

    if (radioInputs.length > 0) {
        return Array.from(radioInputs).some(input => input.checked);
    }

    if (checkboxInputs.length > 0) {
        // Checkboxes are optional, so always return true
        return true;
    }

    return true;
}

// Save Answers
function saveCurrentAnswer() {
    const currentQ = questions[currentQuestion - 1];
    const radioInputs = currentQ.querySelectorAll('input[type="radio"]');
    const checkboxInputs = currentQ.querySelectorAll('input[type="checkbox"]');

    if (radioInputs.length > 0) {
        const checked = currentQ.querySelector('input[type="radio"]:checked');
        if (checked) {
            surveyData[checked.name] = checked.value;
        }
    }

    if (checkboxInputs.length > 0) {
        const checked = currentQ.querySelectorAll('input[type="checkbox"]:checked');
        const name = checkboxInputs[0].name;
        surveyData[name] = Array.from(checked).map(cb => cb.value);
    }
}

// Progress Bar
function updateProgress() {
    const progressPercent = (currentQuestion / totalQuestions) * 100;
    progress.style.width = progressPercent + '%';
}

// Recommendation Algorithm
function calculateRecommendations() {
    const scores = serumDatabase.map(serum => ({
        serum,
        score: calculateSerumScore(serum, surveyData)
    }));

    // Sort by score (highest first)
    scores.sort((a, b) => b.score - a.score);

    // Get top 3 recommendations
    const topRecommendations = scores.slice(0, 3);

    displayResults(topRecommendations);
}

function calculateSerumScore(serum, data) {
    let score = 0;
    const weights = {
        age: 25,
        skinType: 20,
        concerns: 30,
        sunExposure: 10,
        experience: 10,
        budget: 15,
        ingredientPref: 5,
        lifestyle: 10
    };

    // Age matching
    if (serum.suitableFor.age && serum.suitableFor.age.includes(data.age)) {
        score += weights.age;
    }

    // Skin type matching
    if (serum.suitableFor.skinType) {
        if (serum.suitableFor.skinType.includes('all') || serum.suitableFor.skinType.includes(data.skinType)) {
            score += weights.skinType;
        }
    }

    // Concerns matching (most important)
    if (serum.suitableFor.concerns && data.concerns && data.concerns.length > 0) {
        const concernMatches = data.concerns.filter(concern =>
            serum.suitableFor.concerns.includes(concern)
        ).length;
        score += (concernMatches / Math.max(data.concerns.length, 1)) * weights.concerns;
    }

    // Sun exposure matching
    if (serum.suitableFor.sunExposure && serum.suitableFor.sunExposure.includes(data.sunExposure)) {
        score += weights.sunExposure;
    }

    // Experience level matching
    if (serum.suitableFor.experience && serum.suitableFor.experience.includes(data.experience)) {
        score += weights.experience;
    }

    // Budget matching
    if (serum.suitableFor.budget && serum.suitableFor.budget.includes(data.budget)) {
        score += weights.budget;
    }

    // Ingredient preference matching
    if (serum.suitableFor.ingredientPref && serum.suitableFor.ingredientPref.includes(data.ingredientPref)) {
        score += weights.ingredientPref;
    }

    // Lifestyle factors
    if (serum.suitableFor.lifestyle && data.lifestyle && data.lifestyle.length > 0) {
        const lifestyleMatches = data.lifestyle.filter(factor =>
            serum.suitableFor.lifestyle.includes(factor)
        ).length;
        score += (lifestyleMatches / Math.max(data.lifestyle.length, 1)) * weights.lifestyle;
    }

    return score;
}

// Display Results
function displayResults(recommendations) {
    const recommendationsDiv = document.getElementById('recommendations');
    recommendationsDiv.innerHTML = '';

    recommendations.forEach((rec, index) => {
        const { serum, score } = rec;
        const matchPercent = Math.round((score / 125) * 100); // 125 is max possible score

        const card = document.createElement('div');
        card.className = 'recommendation-card';
        card.innerHTML = `
            <div class="recommendation-rank">${index === 0 ? 'Top Match' : `Recommendation #${index + 1}`}</div>
            <h3>${serum.name}</h3>
            <div class="recommendation-type">${serum.type}</div>
            <p class="recommendation-description">${serum.description}</p>

            <div class="key-ingredients">
                <h4>Key Ingredients</h4>
                <div class="ingredients-list">
                    ${serum.ingredients.map(ing => `<span class="ingredient-tag">${ing}</span>`).join('')}
                </div>
            </div>

            <div class="benefits">
                <h4>Benefits</h4>
                <ul class="benefits-list">
                    ${serum.benefits.map(benefit => `<li>${benefit}</li>`).join('')}
                </ul>
            </div>

            <div class="price-range">${serum.price}</div>

            <div class="match-score">
                <strong>${matchPercent}% Match</strong> based on your profile
            </div>
        `;
        recommendationsDiv.appendChild(card);
    });

    displayProfileSummary();

    // Show results, hide survey
    surveyContainer.style.display = 'none';
    resultsContainer.style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function displayProfileSummary() {
    const summaryDiv = document.getElementById('profile-summary');

    const concernsText = surveyData.concerns && surveyData.concerns.length > 0
        ? surveyData.concerns.map(c => formatText(c)).join(', ')
        : 'None selected';

    const lifestyleText = surveyData.lifestyle && surveyData.lifestyle.length > 0
        ? surveyData.lifestyle.map(l => formatText(l)).join(', ')
        : 'None selected';

    summaryDiv.innerHTML = `
        <div class="profile-item">
            <strong>Age Range</strong>
            <span>${formatText(surveyData.age)}</span>
        </div>
        <div class="profile-item">
            <strong>Skin Type</strong>
            <span>${formatText(surveyData.skinType)}</span>
        </div>
        <div class="profile-item">
            <strong>Primary Concerns</strong>
            <span>${concernsText}</span>
        </div>
        <div class="profile-item">
            <strong>Sun Exposure</strong>
            <span>${formatText(surveyData.sunExposure)}</span>
        </div>
        <div class="profile-item">
            <strong>Experience Level</strong>
            <span>${formatText(surveyData.experience)}</span>
        </div>
        <div class="profile-item">
            <strong>Lifestyle Factors</strong>
            <span>${lifestyleText}</span>
        </div>
        <div class="profile-item">
            <strong>Budget</strong>
            <span>${formatText(surveyData.budget)}</span>
        </div>
        <div class="profile-item">
            <strong>Ingredient Preference</strong>
            <span>${formatText(surveyData.ingredientPref)}</span>
        </div>
    `;
}

function formatText(text) {
    if (!text) return '';
    return text.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
}

// Retake Survey
function retakeSurvey() {
    currentQuestion = 1;
    surveyData = {};

    // Clear all inputs
    document.querySelectorAll('input[type="radio"], input[type="checkbox"]').forEach(input => {
        input.checked = false;
    });

    showQuestion(1);
    updateProgress();

    surveyContainer.style.display = 'block';
    resultsContainer.style.display = 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Initialize on load
init();
