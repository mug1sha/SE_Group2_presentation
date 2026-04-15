const presentationData = [
    {
        title: "Group2_UML Presents",
        description: "A comprehensive Software Engineering analysis of 5 diverse systems. Modeling system functionalities, structural components, and logic flows through standardized UML diagrams.",
        slides: [
            { type: "intro", title: "SYSTEM ARCHITECTURE", subtitle: "UML Design Deep-Dive" }
        ]
    },
    {
        tag: "QUESTION 1",
        title: "Q-Commerce Platform",
        description: "The Q-Commerce Online Shopping System is designed to facilitate fast and efficient online purchasing of products. The system supports multiple users including customers, administrators, and delivery personnel, each with distinct roles and responsibilities. To model the system effectively, UML diagrams are used.",
        slides: [
            { id: "Q1-UC", label: "01 // USE CASE", img: "assets/Question 1/260415_11h35m20s_screenshot.png" },
            { id: "Q1-CLASS", label: "02 // CLASS SCHEMA", img: "assets/Question 1/260415_11h35m39s_screenshot.png" },
            { id: "Q1-SEQ", label: "03 // SEQUENTIAL DIAGRAM", img: "assets/Question 1/260415_11h35m59s_screenshot.png" }
        ]
    },
    {
        tag: "QUESTION 2",
        title: "Health-Tech HMS",
        description: "The Hospital Management System is developed to automate healthcare processes such as appointment scheduling, patient record management, and billing. It involves multiple actors including patients, doctors, receptionists, and accountants. UML diagrams are used to model the system.",
        slides: [
            { id: "Q2-UC", label: "01 // USE CASE", img: "assets/Question 2/260415_11h37m39s_screenshot.png" },
            { id: "Q2-CLASS", label: "02 // CLASS SCHEMA", img: "assets/Question 2/260415_11h37m59s_screenshot.png" },
            { id: "Q2-SEQ", label: "03 // SEQUENTIAL DIAGRAM", img: "assets/Question 2/260415_11h38m31s_screenshot.png" }
        ]
    },
    {
        tag: "QUESTION 3",
        title: "Library Engine",
        description: "The Library Management System is designed to manage book borrowing, returning, and inventory tracking efficiently. The system is used by students, faculty members, and librarians. UML diagrams help in modeling the system.",
        slides: [
            { id: "Q3-UC", label: "01 // USE CASE", img: "assets/Question 3/260415_11h39m36s_screenshot.png" },
            { id: "Q3-CLASS", label: "02 // CLASS SCHEMA", img: "assets/Question 3/260415_11h40m05s_screenshot.png" },
            { id: "Q3-SEQ", label: "03 // SEQUENTIAL DIAGRAM", img: "assets/Question 3/260415_11h40m27s_screenshot.png" }
        ]
    },
    {
        tag: "QUESTION 4",
        title: "Online Banking",
        description: "The Online Banking System enables customers to perform secure financial transactions such as transferring funds, paying bills, and checking account balances. It involves both customers and bank staff. UML diagrams are used to model the system.",
        slides: [
            { id: "Q4-UC", label: "01 // USE CASE", img: "assets/Question 4/260415_11h41m15s_screenshot.png" },
            { id: "Q4-CLASS", label: "02 // CLASS SCHEMA", img: "assets/Question 4/260415_11h41m49s_screenshot.png" },
            { id: "Q4-SEQ", label: "03 // SEQUENTIAL DIAGRAM", img: "assets/Question 4/260415_11h42m26s_screenshot.png" }
        ]
    },
    {
        tag: "QUESTION 5",
        title: "Food-Grid Delivery",
        description: "The Food Delivery System connects customers, restaurants, and delivery drivers to enable seamless ordering and delivery of food. The system ensures efficient communication and coordination among all participants. UML diagrams are used to represent the system.",
        slides: [
            { id: "Q5-UC", label: "01 // USE CASE", img: "assets/Question 5/260415_11h43m18s_screenshot.png" },
            { id: "Q5-CLASS", label: "02 // CLASS SCHEMA", img: "assets/Question 5/260415_11h44m00s_screenshot.png" },
            { id: "Q5-SEQ", label: "03 // SEQUENTIAL DIAGRAM", img: "assets/Question 5/260415_11h44m31s_screenshot.png" }
        ]
    },
    {
        title: "Project Conclusion",
        description: "Final system review and team recognition. Thank you for your attention to our UML architecture analysis.",
        slides: [
            { 
                type: "members", 
                title: "PROJECT TEAM", 
                members: [
                    { name: "Mugisha Godson", id: "28837" },
                    { name: "Ingabire Benitha", id: "28747" },
                    { name: "Thierry Abanenatwe", id: "28832" },
                    { name: "Ishimwe Divine", id: "28796" },
                    { name: "Emmanuel Niyitugenera", id: "2701" },
                    { name: "Kamanzi Sangwa Elsy", id: "29572" },
                    { name: "Keza Ingabire Larissa", id: "29571" }
                ]
            }
        ]
    }
];

let currentQ = 0;
let currentD = 0;

function generateSlides() {
    const stage = document.getElementById('presentation-stage');
    stage.innerHTML = presentationData.map((sys, sysIdx) => {
        return `
            <div class="question-slide" id="q-${sysIdx}">
                <div class="diagram-track" id="track-${sysIdx}">
                    ${sys.slides.map((slide, slideIdx) => {
                        if (slide.type === 'intro') {
                            return `
                                <div class="slide intro-slide" id="s-${sysIdx}-${slideIdx}">
                                    <div class="slide-content" style="grid-template-columns: 1fr;">
                                        <div class="slide-info" style="text-align: center; align-items: center;">
                                            <div class="system-index">PREFACE</div>
                                            <h1 class="slide-title" style="font-size: 6rem;">${slide.title}</h1>
                                            <p class="slide-desc" style="max-width: 900px;">${sys.description}</p>
                                            <div style="margin-top: 2rem; color: var(--primary); font-family: 'JetBrains Mono'; font-size: 0.8rem; cursor: pointer;" onclick="navigate('right')">[ PRESS RIGHT TO BEGIN ]</div>
                                        </div>
                                    </div>
                                </div>
                            `;
                        }
                        if (slide.type === 'members') {
                            return `
                                <div class="slide intro-slide" id="s-${sysIdx}-${slideIdx}">
                                    <div class="slide-content" style="grid-template-columns: 1fr;">
                                        <div class="slide-info" style="text-align: center; align-items: center;">
                                            <div class="system-index">TERMINATION</div>
                                            <h1 class="slide-title">${slide.title}</h1>
                                            <div class="member-grid" style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 2rem; margin-top: 3rem; text-align: left; width: 100%; max-width: 800px;">
                                                ${slide.members.map(m => `
                                                    <div style="border-bottom: 1px solid var(--border); padding-bottom: 10px;">
                                                        <div style="color: #fff; font-weight: 600;">${m.name}</div>
                                                        <div style="color: var(--primary); font-family: 'JetBrains Mono'; font-size: 0.8rem;">ID: ${m.id}</div>
                                                    </div>
                                                `).join('')}
                                            </div>
                                            <div style="margin-top: 4rem; color: var(--text-dim); font-size: 0.8rem;">[ END OF TRANSMISSION ]</div>
                                        </div>
                                    </div>
                                </div>
                            `;
                        }
                        return `
                            <div class="slide" id="s-${sysIdx}-${slideIdx}">
                                <div class="slide-content">
                                    <div class="slide-info">
                                        <div class="system-index">${sys.tag} // 0${slideIdx + 1}</div>
                                        <h2 class="slide-title">${sys.title}</h2>
                                        <div class="slide-desc">
                                            <strong style="color: #fff; display: block; margin-bottom: 0.5rem;">${slide.label}</strong>
                                            ${sys.description}
                                        </div>
                                    </div>
                                    <div class="diagram-viewer">
                                        <img src="${slide.img}" alt="${slide.label}" onerror="this.src='https://via.placeholder.com/800x600?text=Image+Not+Found'">
                                    </div>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
    }).join('');

    updateProgressDots();
}

function updateView() {
    const stage = document.getElementById('presentation-stage');
    const tracks = document.querySelectorAll('.diagram-track');
    
    // Horizontal Move
    stage.style.transform = `translate3d(-${currentQ * 100}vw, 0, 0)`;
    
    // Vertical Move
    tracks.forEach((track, idx) => {
        if (idx === currentQ) {
            track.style.transform = `translate3d(0, -${currentD * 100}vh, 0)`;
        }
    });

    // Handle Active Classes
    document.querySelectorAll('.slide').forEach(s => s.classList.remove('active'));
    const currentSlide = document.getElementById(`s-${currentQ}-${currentD}`);
    if (currentSlide) currentSlide.classList.add('active');

    updateProgressDots();
}

function updateProgressDots() {
    const container = document.getElementById('progress-dots');
    if (!container) return;
    container.innerHTML = presentationData.map((_, i) => `
        <div class="progress-dot ${i === currentQ ? 'active' : ''}" onclick="gotoQ(${i})"></div>
    `).join('');
}

window.navigate = function(dir) {
    const maxQ = presentationData.length - 1;
    const maxD = presentationData[currentQ].slides.length - 1;

    switch(dir) {
        case 'up': if (currentD > 0) currentD--; break;
        case 'down': if (currentD < maxD) currentD++; break;
        case 'left': if (currentQ > 0) { currentQ--; currentD = 0; } break;
        case 'right': if (currentQ < maxQ) { currentQ++; currentD = 0; } break;
    }
    updateView();
};

window.gotoQ = function(idx) {
    currentQ = idx;
    currentD = 0;
    updateView();
};

// Keyboard Interactivity
document.addEventListener('keydown', (e) => {
    if (e.key === "ArrowUp") navigate('up');
    if (e.key === "ArrowDown") navigate('down');
    if (e.key === "ArrowLeft") navigate('left');
    if (e.key === "ArrowRight") navigate('right');
});

// Init
document.addEventListener('DOMContentLoaded', () => {
    generateSlides();
    updateView();
});
