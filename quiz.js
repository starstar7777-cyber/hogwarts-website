
const questions = [
    ["You discover a mysterious door. What do you do?", ["Open it immediately.", "Study it for clues.", "Think about what you could gain.", "Ask a friend to come with you."]],
    ["What quality do you admire most?", ["Bravery", "Intelligence", "Ambition", "Loyalty"]],
    ["A magical creature is lost. What do you do?", ["Rescue it without hesitation.", "Research what creature it is.", "Find a clever way to approach it.", "Comfort it and help it home."]],
    ["Which Hogwarts class sounds best?", ["Defence Against the Dark Arts", "Charms", "Potions", "Herbology"]],
    ["How do you handle competition?", ["Give it my all and be brave.", "Use my knowledge and strategy.", "Work hard to achieve victory.", "Enjoy it and encourage everyone."]],
    ["Choose a magical object.", ["A legendary sword", "An enchanted book", "A mysterious ring", "A healing plant"]],
    ["Your potion goes wrong. What do you do?", ["Try to fix it bravely.", "Work out what caused the mistake.", "Find another clever solution.", "Ask for help and stay calm."]],
    ["Someone is being treated unfairly. What do you do?", ["Stand up for them immediately.", "Find evidence and explain the problem.", "Plan a smart way to solve it.", "Support them and listen."]],
    ["Which magical place would you visit?", ["A dangerous dragon cave", "The Hogwarts library", "A secret underground chamber", "A peaceful magical garden"]],
    ["What motivates you most?", ["Doing what is right.", "Discovering new things.", "Achieving my dreams.", "Making people happy."]],
    ["You find a difficult puzzle. What do you do?", ["Take a bold guess.", "Think carefully until I solve it.", "Look for a clever shortcut.", "Solve it with my friends."]],
    ["Which word describes you best?", ["Courageous", "Curious", "Determined", "Kind"]],
    ["You enter a school competition. What matters most?", ["Being brave enough to try.", "Learning something new.", "Winning and reaching my goal.", "Having fun with everyone."]],
    ["How would you spend a free afternoon?", ["Explore somewhere exciting.", "Read or learn something interesting.", "Work on a personal goal.", "Spend time with friends."]],
    ["You discover a secret about Hogwarts. What do you do?", ["Investigate it bravely.", "Try to understand the mystery.", "Keep it secret until I know its value.", "Share it only with people I trust."]],
    ["Which magical lesson would you enjoy most?", ["Learning to fight dark magic.", "Learning ancient magical knowledge.", "Learning powerful potions.", "Learning to care for magical creatures."]],
    ["Your friend feels nervous before an exam. What do you do?", ["Encourage them to be brave.", "Help them understand difficult topics.", "Help them make a study plan.", "Stay beside them and reassure them."]],
    ["What would make you feel proud?", ["Standing up for someone.", "Solving a difficult problem.", "Achieving a big ambition.", "Helping someone succeed."]],
    ["Choose a magical ability.", ["Superhuman courage", "Amazing wisdom", "Powerful leadership", "Healing magic"]],
    ["What would you like people to remember you for?", ["My courage.", "My creativity and intelligence.", "My determination and achievements.", "My kindness and loyalty."]]
];

const houseNames = [
    "Gryffindor",
    "Ravenclaw",
    "Slytherin",
    "Hufflepuff"
];

const questionsArea = document.getElementById("questions");

// Create all 20 questions

questions.forEach((item, index) => {
    let html = `<div class="question-card">
        <h3>${index + 1}. ${item[0]}</h3>`;

    item[1].forEach((answer, i) => {
        html += `
            <label class="option">
                <input type="radio"
                    name="question${index}"
                    value="${houseNames[i]}"
                    required>
                ${answer}
            </label>`;
    });

    html += "</div>";
    questionsArea.innerHTML += html;
});


// Update progress bar

document.querySelectorAll('input[type="radio"]').forEach(radio => {
    radio.addEventListener("change", () => {
        let answered = 0;

        questions.forEach((question, index) => {
            if (document.querySelector(
                `input[name="question${index}"]:checked`
            )) {
                answered++;
            }
        });

        document.getElementById("progress").textContent =
            `Question ${answered} of 20 answered`;

        document.getElementById("progress-fill").style.width =
            (answered / 20 * 100) + "%";
    });
});


// Calculate the house

document.getElementById("sorting-quiz").addEventListener("submit", event => {
    event.preventDefault();

    let scores = {
        Gryffindor: 0,
        Ravenclaw: 0,
        Slytherin: 0,
        Hufflepuff: 0
    };

    questions.forEach((question, index) => {
        const selected = document.querySelector(
            `input[name="question${index}"]:checked`
        );

        if (selected) {
            scores[selected.value]++;
        }
    });

    let highest = Math.max(...Object.values(scores));

    let winners = Object.keys(scores).filter(
        house => scores[house] === highest
    );

    let finalHouse = winners[
        Math.floor(Math.random() * winners.length)
    ];

    // Remember the house and open its page

    window.location.href = "house.html?house=" + finalHouse;
});
