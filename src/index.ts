import {App} from "@slack/bolt";
import {config} from "dotenv";
config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({ event, say }) => {
        app.logger.info(event.channel);
        if(event.channel === process.env.CHANNEL_ID) {
            await say(`Welcome Nya-er to the Nyaud channel! Hope the time you have makes you go Nya~!, <@${event.user}>!`);
        }
    });




 app.message(async ({ message, client }) => {
        if (message.subtype === undefined) {
            if (message.text && message.text.toLowerCase().includes('nya')) {
                await client.chat.postMessage({
                    channel: message.channel,
                    text: "D-did you just say Nya~? UwU",
                    token: process.env.SLACK_BOT_TOKEN!,
                    thread_ts: message.ts
                });
            }
            if (message.text && message.text.toLowerCase().includes('uwu')) {
                await client.chat.postMessage({
                    channel: message.channel,
                    text: "*gasp* you said Uwu~!? OMG that's so sugoi, uwu~! <3",
                    token: process.env.SLACK_BOT_TOKEN!,
                    thread_ts: message.ts
                });
            }
        }
    });    
   

 
app.command('/nya', async ({ command, ack, respond,client, }) => {
  // Acknowledge command request
  await ack();
  const amount = Number(command.text);
    if (isNaN(amount)|| amount === undefined || amount <= 0) {
        await respond('Please provide a valid number.');
        return;
    }
for (let i = 0; i < amount; i++) {
     await client.chat.postMessage({
                    channel: command.channel_id,
                    text: "Nya~",
                    token: process.env.SLACK_BOT_TOKEN!,
                });
}
});




    await app.start(process.env.PORT || 3000);

    app.logger.info("Your Slack bot is running!");
})();


