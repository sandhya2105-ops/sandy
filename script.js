
// ==================================================
// === EDIT ONLY INSIDE THE QUOTES "" BELOW ===
// ==================================================

const MY_NAME = "Raja Sandhya P";

const MY_BRANCH = "1st Year CSE DS Engineering Student";

const MY_BIO = "Curious builder exploring web development, app builder data scientist AI, and creative tech.";

const THEME_COLOR = "#f59e0b";

const BACKGROUND_COLOR = "#090d16";

const CARD_COLOR = "#111827";

const GITHUB_URL = "https://github.com/yourusername";

const LINKEDIN_URL = "https://www.linkedin.com/in/yourusername";

const SKILLS = [
    "HTML5",
    "CSS3",
    "JavaScript",
    "Git & GitHub",
    "VS Code",
    "REST APIs"
];

const HOBBIES = [
    "🏏 Cricket",
    "♟️ Chess",
    "🎨 Poster Design",
    "🤖 Robotics & Tinkering",
    "🎵 Music"
];

const PROJECTS = [
    "Weather JSON Explorer | Fetched live weather data using JavaScript",
    "AI Study Buddy | Interactive prompt assistant powered by Groq API",
    "Personal Portfolio | Vibe-coded site hosted on GitHub Pages"
];

// ==================================================
// === WEBSITE LOGIC BELOW - NO NEED TO EDIT ===
// ==================================================


// Apply personal details

document.getElementById("name").textContent = MY_NAME;

document.getElementById("branch").textContent = MY_BRANCH;

document.getElementById("bio").textContent = MY_BIO;

document.getElementById("footerName").textContent = MY_NAME;


// Apply theme colors

document.documentElement.style.setProperty(
    "--theme-color",
    THEME_COLOR
);

document.documentElement.style.setProperty(
    "--background-color",
    BACKGROUND_COLOR
);

document.documentElement.style.setProperty(
    "--card-color",
    CARD_COLOR
);


// GitHub and LinkedIn links

document.getElementById("githubLink").href = GITHUB_URL;

document.getElementById("linkedinLink").href = LINKEDIN_URL;


// Render skills

const skillsContainer = document.getElementById("skillsContainer");

SKILLS.forEach(function(skill) {

    const card = document.createElement("div");

    card.className = "skill-card";

    card.textContent = skill;

    skillsContainer.appendChild(card);

});


// Render projects

const projectsContainer = document.getElementById("projectsContainer");

PROJECTS.forEach(function(project) {

    const parts = project.split("|");

    const title = parts[0].trim();

    const description = parts.slice(1).join("|").trim();

    const card = document.createElement("div");

    card.className = "project-card";

    const heading = document.createElement("h3");

    heading.textContent = title;

    const paragraph = document.createElement("p");

    paragraph.textContent = description;

    card.appendChild(heading);

    card.appendChild(paragraph);

    projectsContainer.appendChild(card);

});


// Render hobbies

const hobbiesContainer = document.getElementById("hobbiesContainer");

function addHobbyCard(hobby) {

    const card = document.createElement("div");

    card.className = "hobby-card";

    card.textContent = hobby;

    hobbiesContainer.appendChild(card);

}


// Display existing hobbies

HOBBIES.forEach(function(hobby) {

    addHobbyCard(hobby);

});


// Add a new hobby

const hobbyInput = document.getElementById("hobbyInput");

const addHobbyBtn = document.getElementById("addHobbyBtn");

function addNewHobby() {

    const hobby = hobbyInput.value.trim();

    if (hobby === "") {

        alert("Please enter a hobby!");

        return;

    }

    addHobbyCard(hobby);

    hobbyInput.value = "";

}


// Button click event

addHobbyBtn.addEventListener("click", addNewHobby);


// Press Enter to add hobby

hobbyInput.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {

        addNewHobby();

    }

});


// Mobile navigation menu

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function() {

    navLinks.classList.toggle("active");

});


// Close mobile menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");

    });

});
