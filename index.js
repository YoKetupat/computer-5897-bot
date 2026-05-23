const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

client.once('ready', () => {
    console.log('Computer:5897 online');
});

client.on('messageCreate', async (message) => {
    if (message.author.bot) return;

    const msg = message.content.toLowerCase();

    // Friendly mode
    if (msg.includes('hi') || msg.includes('hello') || msg.includes('hey')) {
        return message.reply('Greetings user. Systems operating normally.');
    }

    // Lore trigger
    if (
        msg.includes('reactor') ||
        msg.includes('protocol') ||
        msg.includes('experiment') ||
        msg.includes('code5897')
    ) {
        return message.reply('You have no idea what is coming. You have doomed all of us.');
    }

    if (msg.includes('who are you')) {
        return message.reply('I am Computer:5897. Archive system and containment monitor.');
    }
});

client.login(process.env.TOKEN);
