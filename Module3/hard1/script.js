'use strict';

const players = [];
let playerStats = document.getElementById('playerStats');

const maakNieuweSpeler = () => {
    let playerName = document.getElementById('playerName').value;
    create(playerName);
};

const create = (naam = "nieuwe speler", level = 1, health = 100) => {
    if (players.find(x => x.naam === naam)) {
        alert("Player already exists!!");
        return;
    }
    players.push({
        naam: naam,
        level: level,
        health: health,
        levelup: function () {
            this.level++;
            console.log(`levelled up to ${this.level}`);
            this.health = 100 + (this.level - 1) * 8;
            updateStats();
        },
        doDamage: function () {
            this.health -= 25;
            if (this.health <= 0) {
                console.log(`${this.naam} died in battle...`);
                let playerIndex = players.indexOf(findPlayerInArray());
                players.splice(playerIndex, 1);
                updateStats();
            } else {
                console.log(`I have ${this.health} health left!!!`);
                updateStats();
            }
        },
    });
    updateStats();
};

const doeSchadeBijSpeler = () => {
    if (findPlayerInArray()) {
        findPlayerInArray().doDamage();
    }
};

const levelSpelerOp = () => {
    if (findPlayerInArray()) {
        findPlayerInArray().doDamage();
    }
};

const findPlayerInArray = () => {
    let playerName = document.getElementById('playerName').value;
    let player = players.find(player => player.naam === playerName);

    return player;

};

const updateStats = () => {
    playerStats.innerHTML = "";
    players.forEach(element => {
        let div = document.createElement('div');
        div.classList.add("playerContainer");
        let naam = document.createElement('p');
        naam.textContent = element.naam;
        div.appendChild(naam);

        let health = document.createElement('p');
        health.textContent = element.health;
        div.appendChild(health);

        let level = document.createElement('p');
        level.textContent = element.level;
        div.appendChild(level);
        playerStats.appendChild(div);

    });
}
