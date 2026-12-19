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


    app.message(async ({ message, say }) => {
        if (message.subtype === undefined) {
            if (message.text && message.text.toLowerCase().includes('nya')) {
                await say("D-did you just say Nya~? UwU");
            }
        }
    });

  app.message(async ({ message, say }) => {
        if (message.subtype === undefined) {
            if (message.text && message.text.toLowerCase().includes('uwu')) {
                await say("*gasp* you said Uwu~!? OMG that's so sugoi, uwu~! <3");
            }
        }
    });






    await app.start(process.env.PORT || 3000);

    app.logger.info("Your Slack bot is running!");
})();


