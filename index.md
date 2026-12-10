---
layout: post
title: Christmas Arcade
permalink: /arcade/
---

<div id="menu">
    <h1>🎮 Christmas Arcade 🎄</h1>

    <button onclick="showGame('race')">🛷 Snow Race</button>
    <button onclick="showGame('platformer')">🎅 Platformer</button>
    <button onclick="showGame('rpg')">⚔️ RPG</button>
    <button onclick="showGame('clicker')">💰 Clicker</button>
</div>

<canvas id="gameCanvas" width="1000" height="500"></canvas>

<script>
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let currentGame = "race";

function showGame(game){
    currentGame = game;
}

function drawRace(){
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0,0,1000,500);

    ctx.strokeStyle = "#333";
    ctx.lineWidth = 60;
    ctx.strokeRect(200,100,600,300);

    ctx.fillStyle = "red";
    ctx.fillRect(470,370,50,30);

    ctx.fillStyle = "black";
    ctx.font = "30px Arial";
    ctx.fillText("Snow Race",420,60);
}

function drawPlatformer(){
    ctx.fillStyle = "#87CEEB";
    ctx.fillRect(0,0,1000,500);

    ctx.fillStyle = "#2e8b57";
    ctx.fillRect(0,450,1000,50);

    ctx.fillRect(250,350,120,20);
    ctx.fillRect(450,250,120,20);

    ctx.fillStyle = "red";
    ctx.fillRect(100,400,40,50);

    ctx.fillStyle = "gold";
    ctx.fillRect(700,200,40,40);

    ctx.fillStyle = "black";
    ctx.font = "30px Arial";
    ctx.fillText("Christmas Platformer",330,60);
}

function drawRPG(){
    ctx.fillStyle = "#4CAF50";
    ctx.fillRect(0,0,1000,500);

    ctx.fillStyle = "blue";
    ctx.fillRect(450,220,40,40);

    ctx.fillStyle = "brown";
    ctx.fillRect(700,150,50,50);

    ctx.fillStyle = "black";
    ctx.font = "30px Arial";
    ctx.fillText("RPG Quest",420,60);
}

function drawClicker(){
    ctx.fillStyle = "#ffe082";
    ctx.fillRect(0,0,1000,500);

    ctx.fillStyle = "red";
    ctx.beginPath();
    ctx.arc(500,250,100,0,Math.PI*2);
    ctx.fill();

    ctx.fillStyle = "black";
    ctx.font = "30px Arial";
    ctx.fillText("Present Clicker",390,60);
}

function gameLoop(){
    ctx.clearRect(0,0,canvas.width,canvas.height);

    if(currentGame==="race") drawRace();
    if(currentGame==="platformer") drawPlatformer();
    if(currentGame==="rpg") drawRPG();
    if(currentGame==="clicker") drawClicker();

    requestAnimationFrame(gameLoop);
}

gameLoop();
</script>