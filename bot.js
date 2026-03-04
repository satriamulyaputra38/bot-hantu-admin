require("dotenv").config();

const { 
Client,
GatewayIntentBits,
REST,
Routes,
SlashCommandBuilder
} = require("discord.js");

const client = new Client({
intents: [GatewayIntentBits.Guilds]
});

const commands = [
new SlashCommandBuilder()
.setName("pengumuman")
.setDescription("Membuat pengumuman server")
.addStringOption(option =>
option.setName("pesan")
.setDescription("Isi pengumuman")
.setRequired(true)
)
.toJSON()
];

const rest = new REST({ version: "10" }).setToken(process.env.TOKEN);

async function registerCommands() {
try {

console.log("Register slash command...");

await rest.put(
Routes.applicationGuildCommands(
process.env.CLIENT_ID,
process.env.GUILD_ID
),
{ body: commands }
);

console.log("Command berhasil dibuat");

} catch (error) {
console.error(error);
}
}

client.once("ready", () => {
console.log(`Bot aktif sebagai ${client.user.tag}`);
});

client.on("interactionCreate", async interaction => {

if (!interaction.isChatInputCommand()) return;

if (interaction.commandName === "pengumuman") {

const pesan = interaction.options.getString("pesan");

await interaction.reply({
content: `📢 **PENGUMUMAN**\n\n${pesan}`
});

}

});

registerCommands();

client.login(process.env.TOKEN);