require("dotenv").config(); // eng yuqorida bo‘lsin

const TelegramBot = require("node-telegram-bot-api");

const TOKEN = process.env.BOT_TOKEN;

if (!TOKEN) {
  console.error("❌ BOT_TOKEN topilmadi (.env tekshir)");
  process.exit(1);
}

const bot = new TelegramBot(TOKEN, { polling: true });

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(
    msg.chat.id,
    "Salom! Hex Web App bot ishlayapti ✅",
    {
      reply_markup: {
        keyboard: [[
          {
            text: "Open Hex App 🚀",
            web_app: {
              url: "https://web-web-lac.vercel.app/"
            }
          }
        ]],
        resize_keyboard: true
      }
    }
  );
});

bot.on("message", (msg) => {
  if (msg.web_app_data?.data) {
    let data;
    try {
      data = JSON.parse(msg.web_app_data.data);
    } catch {
      data = msg.web_app_data.data;
    }

    bot.sendMessage(
      msg.chat.id,
      `✅ Web App dan data keldi:\n${JSON.stringify(data, null, 2)}`
    );
  }
});

console.log("✅ Bot ishga tushdi");
