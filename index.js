const fs = require('fs');
const bcrypt = require('bcrypt');
const readline = require('readline-sync');

const USERS_FILE = 'users.json';

// Load users
function loadUsers() {
    const data = fs.readFileSync(USERS_FILE, 'utf8');
    return JSON.parse(data);
}

// Save users
function saveUsers(users) {
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}

// Signup function
function signup() {
    console.log("=== Signup ===");
    const name = readline.question("Enter your name: ");
    const password = readline.question("Enter your password: ", { hideEchoBack: true });

    const users = loadUsers();

    if (users.find(user => user.name === name)) {
        console.log("User already exists!");
        return;
    }

    const hashedPassword = bcrypt.hashSync(password, 10);
    users.push({ name, password: hashedPassword });
    saveUsers(users);

    console.log("Signup successful! You can now login.");
}

// Login function
function login() {
    console.log("=== Login ===");
    const name = readline.question("Enter your name: ");
    const password = readline.question("Enter your password: ", { hideEchoBack: true });

    const users = loadUsers();
    const user = users.find(u => u.name === name);

    if (!user) {
        console.log("User not found!");
        return;
    }

    const match = bcrypt.compareSync(password, user.password);
    if (match) {
        console.log(`Welcome ${name}! You are inside the Gatekeeper portal.`);
    } else {
        console.log("Incorrect password!");
    }
}

// Main menu
function main() {
    console.log("=== Gatekeeper ===");
    console.log("1. Signup");
    console.log("2. Login");
    const choice = readline.question("Choose an option: ");

    if (choice === '1') signup();
    else if (choice === '2') login();
    else console.log("Invalid choice!");
}

main();
