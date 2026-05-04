import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Discord Webhook URL from user request
  const DISCORD_WEBHOOK_URL = "https://canary.discord.com/api/webhooks/1500760221738467389/So22Dn9YcuR6QOIe_8tDUvv-wUtobRUsfoX1xBdOh5NXudHOgKa5d5mb4sFx8t18l2ho";

  app.post("/api/report", async (req, res) => {
    try {
      const { fraudsterName, fraudsterNumber, applicantNumber, complaint, transactionId } = req.body;

      if (!fraudsterNumber || !applicantNumber || !transactionId) {
        return res.status(400).json({ error: "Missing required fields" });
      }

      const discordPayload = {
        embeds: [
          {
            title: "🚨 New Fraud Report Filed",
            color: 0xDC2626, // Crimson Red
            fields: [
              { name: "Fraudster Name", value: fraudsterName || "Not provided", inline: true },
              { name: "Fraudster Number", value: fraudsterNumber, inline: true },
              { name: "Applicant Number", value: applicantNumber, inline: true },
              { name: "Transaction ID", value: `\`${transactionId}\``, inline: true },
              { name: "Amount", value: "599 BDT", inline: true },
              { name: "Complaint Details", value: complaint || "No details provided" },
            ],
            timestamp: new Date().toISOString(),
            footer: { text: "FraudShield Protection System" }
          }
        ]
      };

      const response = await fetch(DISCORD_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(discordPayload),
      });

      if (!response.ok) {
        throw new Error(`Discord API responded with ${response.status}`);
      }

      res.status(200).json({ success: true });
    } catch (error) {
      console.error("Error sending to Discord:", error);
      res.status(500).json({ error: "Failed to process report" });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
