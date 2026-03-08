// src/lib/identityGenerator.js

const adjectives = [
    "Silent", "Hidden", "Ghost", "Shadow", "Neon", "Midnight",
    "Secret", "Crimson", "Golden", "Azure", "Phantom", "Lunar",
    "Solar", "Astral", "Quantum", "Cyber", "Mystic", "Stealth"
];

const animals = [
    { name: "Fox", emoji: "🦊" },
    { name: "Owl", emoji: "🦉" },
    { name: "Wolf", emoji: "🐺" },
    { name: "Cat", emoji: "🐈" },
    { name: "Raven", emoji: "🐦‍⬛" },
    { name: "Tiger", emoji: "🐅" },
    { name: "Dragon", emoji: "🐉" },
    { name: "Falcon", emoji: "🦅" },
    { name: "Bear", emoji: "🐻" },
    { name: "Snake", emoji: "🐍" },
    { name: "Shark", emoji: "🦈" },
    { name: "Panther", emoji: "🐆" }
];

const colors = [
    "#FF007F", "#00F0FF", "#7D00FF", "#FFB800",
    "#00FF66", "#FF003C", "#9D00FF", "#00E5FF"
];

export function generateIdentity() {
    const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
    const animal = animals[Math.floor(Math.random() * animals.length)];
    const color = colors[Math.floor(Math.random() * colors.length)];

    return {
        name: `${adj} ${animal.name}`,
        emoji: animal.emoji,
        color,
        id: Math.random().toString(36).substr(2, 9) // unique identifier locally
    };
}
