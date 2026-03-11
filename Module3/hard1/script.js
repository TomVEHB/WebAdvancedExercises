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
            this.health = 100 + (this.level - 1) * 8;
            updateStats();
        },
        doDamage: function () {
            this.health -= 25;
            if (this.health <= 0) {
                let playerIndex = players.indexOf(findPlayerInArray());
                players.splice(playerIndex, 1);
                updateStats();
            } else {
                updateStats();
            }
        },
        updateHealthbar: function (healthbar) {
            const maxHealth = 100 + (this.level - 1) * 8;
            const healthPercent = this.health / maxHealth;
            healthbar.max = maxHealth;
            healthbar.value = this.health;
            console.log(healthPercent);
            if (healthPercent > 0.8) {
                healthbar.classList.toggle('green');
            } else if (healthPercent > 0.3) {
                healthbar.classList.toggle("yellow");
            } else {
                healthbar.classList.toggle("red");
            }
        }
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
        findPlayerInArray().levelup();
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

        let health = document.createElement('progress');
        health.id = element.naam;
        div.appendChild(health);
        element.updateHealthbar(health);

        let level = document.createElement('p');
        level.textContent = element.level;
        div.appendChild(level);
        playerStats.appendChild(div);

    });
}
