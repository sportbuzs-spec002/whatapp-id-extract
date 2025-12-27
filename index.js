// 📤 WhatsApp Group Exporter – FIXED + DEBUG VERSION

const { Client, LocalAuth } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");
const XLSX = require("xlsx");

console.log("🚀 Script started");

// ================= CLIENT =================
const client = new Client({
  authStrategy: new LocalAuth(),
  puppeteer: {
    headless: false, // 🔥 IMPORTANT: browser dikhega
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  },
});

client.on("qr", (qr) => {
  console.log("📲 QR RECEIVED");
  qrcode.generate(qr, { small: true });
});

client.on("authenticated", () => {
  console.log("🔐 Authenticated");
});

client.on("ready", async () => {
  console.log("✅ WhatsApp READY (event fired)");

  try {
    console.log("⏳ Waiting 5 seconds for full sync...");
    await new Promise((r) => setTimeout(r, 5000));

    console.log("📥 Fetching chats...");
    const chats = await client.getChats();

    console.log("📊 Total chats:", chats.length);

    const groups = chats.filter((c) => c.isGroup);
    console.log("👥 Total groups:", groups.length);

    if (groups.length === 0) {
      console.log("⚠️ No groups found");
      process.exit(0);
    }

    // ===== EXCEL =====
    const data = [["Group Name", "Group ID"]];

    groups.forEach((g) => {
      data.push([g.name, g.id._serialized]);
    });

    const ws = XLSX.utils.aoa_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Groups");

    XLSX.writeFile(wb, "whatsapp_groups.xlsx");

    console.log("✅ Excel file created: whatsapp_groups.xlsx");
    process.exit(0);
  } catch (err) {
    console.error("❌ ERROR:", err.message);
  }
});

// ================= START =================
client.initialize();

// keep alive
setInterval(() => {}, 1000);
