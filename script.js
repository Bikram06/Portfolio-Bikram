// ===============================
// PORTFOLIO - BIKRAM PRATAP SINGH
// ===============================


// ===============================
// NAVIGATION
// ===============================

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.forEach(function (item) {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});


// ===============================
// DARK / LIGHT MODE
// ===============================

const themeToggle = document.getElementById("themeToggle");

const sunIcon = document.getElementById("sunIcon");

const moonIcon = document.getElementById("moonIcon");


if (themeToggle) {

    themeToggle.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {

            if (sunIcon) {
                sunIcon.style.display = "none";
            }

            if (moonIcon) {
                moonIcon.style.display = "block";
            }

            localStorage.setItem("theme", "dark");

        } else {

            if (sunIcon) {
                sunIcon.style.display = "block";
            }

            if (moonIcon) {
                moonIcon.style.display = "none";
            }

            localStorage.setItem("theme", "light");

        }

    });

}


// ===============================
// LOAD SAVED THEME
// ===============================

const savedTheme = localStorage.getItem("theme");


if (savedTheme === "dark") {

    document.body.classList.add("dark-mode");

    if (sunIcon) {
        sunIcon.style.display = "none";
    }

    if (moonIcon) {
        moonIcon.style.display = "block";
    }

}


// ===============================
// SMOOTH SCROLLING
// ===============================

const sectionLinks = document.querySelectorAll(
    'a[href^="#"]'
);


sectionLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        const target = document.querySelector(targetId);


        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


// ===============================
// ACTIVE NAVIGATION ON SCROLL
// ===============================

const sections = document.querySelectorAll("section");


window.addEventListener("scroll", function () {

    let currentSection = "";


    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;

        const sectionHeight = section.clientHeight;


        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {

            currentSection = section.getAttribute("id");

        }

    });


    navLinks.forEach(function (link) {

        link.classList.remove("active");


        if (
            link.getAttribute("href") ===
            "#" + currentSection
        ) {

            link.classList.add("active");

        }

    });

});


// ===============================
// CONTACT - EMAIL
// ===============================

const email = "bikram600singh@gmail.com";


function sendEmail() {

    window.location.href =
        "mailto:" + email;

}


// ===============================
// CONTACT - PHONE
// ===============================

const phone = "+916009121660";


function callBikram() {

    window.location.href =
        "tel:" + phone;

}


// ===============================
// GITHUB PROJECT LINKS
// ===============================

function openGitHub() {

    window.open(
        "https://github.com/bikram06",
        "_blank"
    );

}


// ===============================
// PROJECT INFORMATION
// ===============================

const projects = [

    {
        name: "Software Defect Prediction Using Machine Learning",

        technologies: [
            "Python",
            "Scikit-learn",
            "Pandas",
            "NumPy",
            "Matplotlib"
        ],

        description:
            "Built and compared Logistic Regression, Decision Tree, Random Forest and SVM models to predict software defects from historical project data."
    },


    {
        name: "Stock Market Prediction",

        technologies: [
            "Python",
            "Pandas",
            "NumPy",
            "Scikit-learn",
            "Matplotlib"
        ],

        description:
            "Developed an end-to-end machine learning pipeline for forecasting stock prices using historical market data."
    },


    {
        name: "Sorting Visualizer",

        technologies: [
            "HTML",
            "CSS",
            "JavaScript",
            "DOM Manipulation",
            "Git",
            "GitHub"
        ],

        description:
            "Built an interactive web application to visualize Bubble Sort, Merge Sort and Quick Sort algorithms in real time."
    }

];


// ===============================
// DISPLAY PROJECT DETAILS
// ===============================

console.log("Bikram Pratap Singh Portfolio");

console.log("Projects:");

projects.forEach(function (project) {

    console.log(
        project.name +
        " - " +
        project.technologies.join(", ")
    );

});


// ===============================
// SKILLS
// ===============================

const skills = {

    programming: [
        "Java",
        "Python",
        "C++",
        "JavaScript"
    ],

    concepts: [
        "Object-Oriented Programming",
        "Data Structures",
        "Algorithms"
    ],

    databases: [
        "SQL",
        "SQL Server",
        "Database Concepts"
    ],

    machineLearning: [
        "Pandas",
        "NumPy",
        "Scikit-learn",
        "EDA",
        "Regression",
        "Classification",
        "RMSE",
        "R²",
        "Model Evaluation"
    ],

    web: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "DOM Manipulation"
    ],

    tools: [
        "Git",
        "GitHub",
        "VS Code",
        "IntelliJ IDEA",
        "Eclipse",
        "Linux"
    ],

    cloud: [
        "AWS Cloud Foundations"
    ]

};


console.log("Skills:", skills);


// ===============================
// SCROLL TO TOP BUTTON
// ===============================

const scrollTopButton =
    document.getElementById("scrollTop");


if (scrollTopButton) {

    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {

            scrollTopButton.style.display = "block";

        } else {

            scrollTopButton.style.display = "none";

        }

    });


    scrollTopButton.addEventListener(
        "click",
        function () {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        }
    );

}


// ===============================
// CURRENT YEAR
// ===============================

const yearElement =
    document.getElementById("currentYear");


if (yearElement) {

    yearElement.textContent =
        new Date().getFullYear();

}