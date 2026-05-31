const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

const allowedDomains = [
    "discord.gg",
    "youtube.com",
    "youtu.be"
];

client.on('messageCreate', async (message) => {
    if (message.author.bot) return;

    // Link Protection
    const linkRegex = /(https?:\/\/[^\s]+)/gi;
    const links = message.content.match(linkRegex);

    if (links) {
        const invalidLink = links.find(link =>
            !allowedDomains.some(domain => link.includes(domain))
        );

        if (invalidLink) {
            await message.delete();
            return message.channel.send(
                `⚠️ ${message.author}, unknown links are not allowed!`
            );
        }
    }

    // Caps Lock Protection
    if (
        message.content.length > 5 &&
        message.content === message.content.toUpperCase()
    ) {
        return message.reply(
            "⚠️ Please don't use excessive CAPS LOCK."
        );
    }

    // Number Spam Protection
    const numbers = message.content.match(/\d/g);
    if (numbers && numbers.length >= 10) {
        return message.reply(
            "⚠️ Too many numbers detected!"
        );
    }
});

client.login('MTUxMDYwNTEzNDk3ODM1NTI5MA.Gambkg.SBIQZHEoHoBWBcSEfq-xoeoJmRo0u4VwS5pBj8');