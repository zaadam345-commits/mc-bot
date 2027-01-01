const mineflayer = require('mineflayer');
const express = require('express');
const app = express();

app.get('/', (req, res) => res.send('Bot is running'));
app.listen(3000);

function createBot() {
  const bot = mineflayer.createBot({
    host: 'kysm.aternos.me',
    port: 26895,
    username: 'AFK_Bot',
    version: false
  });

  bot.on('spawn', () => {
    setInterval(() => {
      bot.setControlState('jump', true);
      setTimeout(() => bot.setControlState('jump', false), 500);
    }, 30000);
  });

  bot.on('end', () => setTimeout(createBot, 5000));
  bot.on('error', err => console.log(err));
}

createBot();
