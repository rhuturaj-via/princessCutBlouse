import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";

const app = express();
app.use(cors());
app.use(express.json());

const draftGuide = {
  title: "Princess Cut Blouse Draft",
  chestSize: 40,
  ease: "1 inch total blouse ease",
  overview:
    "A balanced size-40 foundation draft with shaping directed into the princess seam for a clean bust fit and a smooth waist contour.",
  fitNotes: [
    "All values are in inches and assume a full chest measure of 40 inches.",
    "Use the wearer's actual waist, blouse length, and bust height for final marking.",
    "Keep the princess seam soft through the bust point instead of sharply angular.",
  ],
  measurements: [
    { label: "Bust", value: "40", note: "Full chest measurement" },
    { label: "Quarter bust", value: "10", note: "Base block division" },
    { label: "Draft width", value: "10.5", note: "Quarter bust plus ease" },
    { label: "Armhole depth", value: "8.5-9", note: "Use 9 for a softer fit" },
    { label: "Neck width", value: "3", note: "Front and back" },
    { label: "Back neck depth", value: "1", note: "Classic blouse block" },
    { label: "Front neck depth", value: "6-7", note: "Adjust to design" },
    { label: "Shoulder", value: "7.5-8", note: "Before slope drop" },
    { label: "Shoulder slope", value: "1", note: "Drop from neck point" },
    { label: "Bust span", value: "7.5-8", note: "Half span marks bust point" },
  ],
  backDraft: [
    "Draw a rectangle 10.5 inches wide and the required blouse length.",
    "Mark a 3 inch neck width and 1 inch back neck depth.",
    "Take a 7.5 to 8 inch shoulder and drop it by 1 inch for the slope.",
    "Square down the armhole depth at 8.5 to 9 inches and shape the back armhole.",
    "On the waist line, mark quarter waist plus 0.5 inch ease.",
    "Add a back dart with 0.75 to 1 inch total intake if waist suppression is needed.",
  ],
  frontDraft: [
    "Draw a second rectangle matching the back width and blouse length.",
    "Mark a 3 inch neck width with a 6 to 7 inch front neck depth.",
    "Take the same 7.5 to 8 inch shoulder with a 1 inch drop.",
    "Mark the same armhole depth and shape the front armhole slightly deeper than the back.",
    "Place the bust point at 3.75 to 4 inches from center front using the bust span.",
    "Use the actual bust height and mark quarter waist plus 0.5 inch ease on the waist line.",
  ],
  princessLine: [
    "Start the seam from the shoulder mid-point or from the armhole princess position.",
    "Run the line directly through the bust point and continue into the waist shaping.",
    "Transfer the front waist dart intake into this seam.",
    "Blend the seam so the side front carries the bust fullness while the center front stays clean.",
    "True both seam lengths before cutting the cloth.",
  ],
  seamAllowances: [
    { edge: "Side seams", value: "1 inch" },
    { edge: "Shoulders", value: "0.5 inch" },
    { edge: "Neckline", value: "0.25-0.5 inch" },
    { edge: "Armhole", value: "0.25-0.5 inch" },
    { edge: "Hem", value: "1 inch" },
  ],
  cuttingNotes: [
    "Cut one back on fold or as a pair depending on the opening.",
    "Cut center front and side front as separate panels after splitting the princess seam.",
    "Mark grainlines before adding seam allowance.",
    "If the fabric is crisp, clip the curve sparingly after stitching the princess seam.",
  ],
};

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/draft/princess-cut-blouse", (req, res) => {
  const chest = Number.parseInt(req.query.chest ?? "40", 10);

  if (chest !== 40) {
    res.status(400).json({
      error: "This draft is prepared specifically for chest size 40.",
    });
    return;
  }

  res.json(draftGuide);
});

app.post("/api/__via/telemetry", (req, res) => {
  const logDir = "/var/log/via";
  fs.mkdirSync(logDir, { recursive: true });
  const events = Array.isArray(req.body) ? req.body : [req.body];
  for (const event of events) {
    const line = JSON.stringify(event) + "\n";
    fs.appendFileSync(path.join(logDir, "telemetry.jsonl"), line);
    if (event.type === "error" || (event.type === "console" && event.level === "error")) {
      fs.appendFileSync(path.join(logDir, "errors.jsonl"), line);
    }
  }
  res.json({ ok: true });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Express listening on :${PORT}`));
