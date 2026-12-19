require("dotenv").config();
const express = require("express");
const app = express();
app.use(express.json());
app.use(express.static("public"));

const started = Date.now();
const stats = { messages: 0, commands: 0 };
const botName = process.env.BOT_NAME || "SiFUU X BOT V2";

const menu = () => `🤖 ${botName}\n\n🛡️ GROUP & SAFETY\n.help  .menu  .rules  .report\n\n🎉 FUN\n.joke  .fact  .quote  .quiz  .truth  .dare\n\n⚙️ SYSTEM\n.ping  .time  .about`;

function replyFor(input) {
  const cmd = input.trim().toLowerCase().split(/\s+/)[0];
  const replies = {
    ".menu": menu(),
    ".help": "কমান্ড দেখতে .menu লিখুন।",
    ".ping": "🟢 SiFUU X BOT is running!",
    ".about": `${botName} — community assistant starter.`,
    ".rules": "গ্রুপে সম্মানজনক আচরণ করুন। স্প্যাম, প্রতারণা ও ক্ষতিকর লিংক এড়িয়ে চলুন।",
    ".joke": "শিক্ষক: হোমওয়ার্ক কোথায়? ছাত্র: স্যার, ক্লাউডে—ডাউনলোড হচ্ছে! 😄",
    ".fact": "মজার তথ্য: অক্টোপাসের তিনটি হৃদপিণ্ড আছে।",
    ".quote": "ছোট ছোট ভালো অভ্যাসই বড় পরিবর্তন আনে।",
    ".quiz": "প্রশ্ন: পৃথিবীর সবচেয়ে বড় মহাসাগর কোনটি? উত্তর: প্রশান্ত মহাসাগর।",
    ".truth": "আজকের প্রশ্ন: তোমার শেখা সবচেয়ে মজার বিষয় কী?",
    ".dare": "চ্যালেঞ্জ: কাউকে একটি আন্তরিক ধন্যবাদ জানাও।",
    ".time": `সার্ভার সময়: ${new Date().toLocaleString()}`
  };
  return replies[cmd] || "কমান্ডটি বুঝতে পারিনি। সব কমান্ড দেখতে .menu লিখুন।";
}

// Demo endpoint for testing the command engine locally.
app.post("/api/message", (req, res) => {
  const message = String(req.body.message || "");
  stats.messages++;
  if (message.trim().startsWith(".")) stats.commands++;
  res.json({ bot: botName, reply: replyFor(message) });
});

app.get("/health", (_req, res) => res.json({
  status: "ok", bot: botName, uptimeSeconds: Math.floor((Date.now()-started)/1000), ...stats
}));

// Official Cloud API webhook verification. This does not provide WhatsApp group moderation.
app.get("/webhook", (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];
  if (mode === "subscribe" && token === process.env.WHATSAPP_VERIFY_TOKEN) return res.status(200).send(challenge);
  res.sendStatus(403);
});
app.post("/webhook", (req, res) => {
  // Add verified official Cloud API event handling here.
  res.sendStatus(200);
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`${botName} listening on ${port}`));
