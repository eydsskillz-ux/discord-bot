require('dotenv').config();
const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers
  ]
});

// Put your 7 channel IDs here
const channelIds = [
  '1357868122933035100',
  '1357887443470389430',
  '1457446503579914494',
  '1488630445427130478',
  '1457446727673053286',
  '1457446780831793233',
  '1457462333247983628'
];

client.once('ready', () => {
  console.log(`Logged in as ${client.user.tag}`);
});

client.on('guildMemberAdd', async (member) => {
  console.log(`${member.user.tag} joined ${member.guild.name}`);

  for (const channelId of channelIds) {
    try {
      const channel = await client.channels.fetch(channelId);

      if (!channel) {
        console.log(`Channel not found: ${channelId}`);
        continue;
      }

      if (!channel.isTextBased()) {
        console.log(`Channel is not a text channel: ${channelId}`);
        continue;
      }

      // SEND MESSAGE
      const msg = await channel.send(`<@${member.id}>`);

      // DELETE AFTER 2 SECONDS
      setTimeout(() => {
        msg.delete().catch(() => {});
      }, 2000);

    } catch (error) {
      console.error(`Failed to send message in channel ${channelId}:`, error);
    }
  }
});

client.login(process.env.TOKEN);
