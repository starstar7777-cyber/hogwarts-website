
const house = new URLSearchParams(window.location.search).get("house");

const houses = {
    Gryffindor: {
        symbol: "🦁",
        motto: "Where dwell the brave at heart.",
        welcome: "Welcome to Gryffindor! Your courage brought you here.",
        primary: "#740E16",
        secondary: "#C49A32",
        background: "#241414",
        card: "#3B2020",
        text: "#FFF0D5",
        accent: "#E7BE64",
        image: "https://placehold.co/900x400/740E16/ffffff?text=GRYFFINDOR+COMMON+ROOM",
        room: "Welcome to the Gryffindor Common Room! A warm and welcoming place for brave witches and wizards.",
        history: "Gryffindor was founded by Godric Gryffindor. He valued bravery, courage and determination.",
        traits: ["Bravery", "Courage", "Determination", "Chivalry"],
        members: ["Harry Potter", "Hermione Granger", "Ron Weasley", "Albus Dumbledore"],
        facts: ["The house colours are red and gold.", "Its symbol is the lion.", "Its founder was Godric Gryffindor."]
    },

    Ravenclaw: {
        symbol: "🦅",
        motto: "Wit beyond measure is man's greatest treasure.",
        welcome: "Welcome to Ravenclaw! Your curiosity brought you here.",
        primary: "#193D65",
        secondary: "#A88955",
        background: "#111D2B",
        card: "#22344A",
        text: "#EAF1FA",
        accent: "#D2B77D",
        image: "https://placehold.co/900x400/193D65/ffffff?text=RAVENCLAW+COMMON+ROOM",
        room: "Welcome to the Ravenclaw Common Room! A peaceful place for curious and creative minds.",
        history: "Ravenclaw was founded by Rowena Ravenclaw. She valued intelligence, wisdom and learning.",
        traits: ["Intelligence", "Wisdom", "Creativity", "Curiosity"],
        members: ["Luna Lovegood", "Cho Chang", "Filius Flitwick", "Garrick Ollivander"],
        facts: ["The house colours are blue and bronze.", "Its symbol is the eagle.", "Its founder was Rowena Ravenclaw."]
    },

    Slytherin: {
        symbol: "🐍",
        motto: "Those cunning folk use any means to achieve their ends.",
        welcome: "Welcome to Slytherin! Your ambition brought you here.",
        primary: "#174D36",
        secondary: "#AAAAAA",
        background: "#101F19",
        card: "#203B30",
        text: "#E5F2E9",
        accent: "#B9D0C1",
        image: "https://placehold.co/900x400/174D36/ffffff?text=SLYTHERIN+COMMON+ROOM",
        room: "Welcome to the Slytherin Common Room! A mysterious and elegant place beneath Hogwarts.",
        history: "Slytherin was founded by Salazar Slytherin. He valued ambition, resourcefulness and determination.",
        traits: ["Ambition", "Cunning", "Leadership", "Resourcefulness"],
        members: ["Draco Malfoy", "Severus Snape", "Merlin", "Horace Slughorn"],
        facts: ["The house colours are green and silver.", "Its symbol is the serpent.", "Its founder was Salazar Slytherin."]
    },

    Hufflepuff: {
        symbol: "🦡",
        motto: "Those patient Hufflepuffs are true and unafraid of toil.",
        welcome: "Welcome to Hufflepuff! Your kindness brought you here.",
        primary: "#B18A24",
        secondary: "#252525",
        background: "#211E15",
        card: "#393020",
        text: "#FFF3CF",
        accent: "#E7C65F",
        image: "https://placehold.co/900x400/B18A24/ffffff?text=HUFFLEPUFF+COMMON+ROOM",
        room: "Welcome to the Hufflepuff Common Room! A cosy and welcoming place filled with warmth, plants and friendship.",
        history: "Hufflepuff was founded by Helga Hufflepuff. She valued hard work, patience, loyalty and fairness.",
        traits: ["Loyalty", "Kindness", "Patience", "Hard Work"],
        members: ["Cedric Diggory", "Nymphadora Tonks", "Newt Scamander", "Pomona Sprout"],
        facts: ["The house colours are yellow and black.", "Its symbol is the badger.", "Its founder was Helga Hufflepuff."]
    }
};

if (!houses[house]) {
    window.location.href = "index.html";
} else {
    const data = houses[house];

    document.title = house + " | Hogwarts";

    document.body.style.setProperty("--primary", data.primary);
    document.body.style.setProperty("--secondary", data.secondary);
    document.body.style.setProperty("--background", data.background);
    document.body.style.setProperty("--card", data.card);
    document.body.style.setProperty("--text", data.text);
    document.body.style.setProperty("--accent", data.accent);

    document.getElementById("house-name").textContent = house.toUpperCase();
    document.getElementById("house-symbol").textContent = data.symbol;
    document.getElementById("house-motto").textContent = data.motto;
    document.getElementById("welcome-message").textContent = data.welcome;

    document.getElementById("house-image").src = data.image;
    document.getElementById("house-image").alt = house + " Common Room";

    document.getElementById("room-description").textContent = data.room;
    document.getElementById("house-history").textContent = data.history;

    data.traits.forEach(trait => {
        document.getElementById("house-traits").innerHTML +=
            `<span class="trait">${trait}</span>`;
    });

    data.members.forEach(member => {
        document.getElementById("famous-members").innerHTML +=
            `<div class="member">${member}</div>`;
    });

    data.facts.forEach(fact => {
        document.getElementById("house-facts").innerHTML +=
            `<div class="fact">✦ ${fact}</div>`;
    });
}
