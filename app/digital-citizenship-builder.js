"use client";

import { useState, useRef } from "react";
/* ─────────────────────────────────────────────
   ESTUS HEALTH — Digital Citizenship Rules Builder
   "Build better communities. One rule at a time."
   ───────────────────────────────────────────── */
// ── Preset Rule Packs ──────────────────────────
const PRESET_PACKS = {
  core_safety: {
    name: "Core Safety",
    icon: "\u{1F6E1}\uFE0F",
    description: "Essential safety rules for any online community",
    rules: [
      {
        title: "Protect Personal Information",
        neuroAffirming: "Keep your real name, address, school, and phone number private. You get to choose what you share and when. Your safety matters more than being polite to someone asking for details.",
        standard: "Never share personal information such as your real name, address, school, phone number, or passwords with other players or community members.",
        consequence: "First time: Friendly reminder and help removing the information. Repeated: Temporary mute while a moderator checks in with you privately."
      },
      {
        title: "No Threatening or Intimidating Behaviour",
        neuroAffirming: "Everyone deserves to feel safe here. Threats, even \u2018jokes\u2019 about harm, make spaces feel unsafe for people who have experienced real harm. If you are frustrated, it is okay to step away.",
        standard: "Threats of any kind, including those framed as jokes, are not permitted. This includes threats to harm, doxx, or intimidate other members.",
        consequence: "Immediate temporary ban. Reviewed by moderators before access is restored. Repeated behaviour results in permanent removal."
      },
      {
        title: "Report, Don\u2019t Retaliate",
        neuroAffirming: "If someone breaks a rule or makes you uncomfortable, tell a moderator. Fighting back usually escalates things and puts you at risk too. Reporting is not \u2018snitching\u2019, it is how communities stay safe.",
        standard: "If you witness rule-breaking behaviour, report it to a moderator rather than engaging or retaliating. Do not take moderation into your own hands.",
        consequence: "No consequence for reporting (ever). Retaliation is treated the same as the original offence."
      }
    ]
  },
  respectful_communication: {
    name: "Respectful Communication",
    icon: "\uD83D\uDCAC",
    description: "Rules for healthy interaction and dialogue",
    rules: [
      {
        title: "Be Kind, Even When You Disagree",
        neuroAffirming: "Disagreements happen, and that is okay. Challenge ideas, not people. If you notice you are getting heated, it is fine to say \u2018I need a break from this conversation\u2019 and come back later.",
        standard: "Treat all members with respect. Disagreements should focus on ideas and opinions, not personal attacks. Maintain a constructive tone in all interactions.",
        consequence: "First time: Message removed with a reminder. Repeated: Temporary chat restriction with a moderator check-in."
      },
      {
        title: "No Hate Speech or Discrimination",
        neuroAffirming: "This space is for everyone. Language that targets someone\u2019s race, gender, sexuality, disability, religion, or identity is not welcome here. Many of us have been on the receiving end of that language, and we are building something different.",
        standard: "Hate speech, slurs, and discriminatory language targeting race, gender, sexuality, disability, religion, or any other identity are strictly prohibited.",
        consequence: "Immediate message removal and temporary ban. Moderator review before reinstatement. Pattern of behaviour results in permanent ban."
      },
      {
        title: "Use Content Warnings When Needed",
        neuroAffirming: "If you are sharing something heavy (mental health struggles, distressing news, graphic content), give people a heads up first. Not everyone is in a place to process that content right now, and a simple warning lets people make that choice for themselves.",
        standard: "Use appropriate content warnings (CW) or spoiler tags when discussing potentially distressing topics such as violence, mental health crises, or graphic content.",
        consequence: "First time: Moderator adds a content warning and sends a friendly reminder. Repeated: Temporary posting restriction."
      },
      {
        title: "No Spamming or Flooding",
        neuroAffirming: "Shared spaces work best when everyone can follow the conversation without being overwhelmed. Rapid-fire messages, repeated content, or excessive caps can make it hard for others (especially those with sensory sensitivities) to engage.",
        standard: "Do not spam, flood, or excessively repeat messages in any channel. This includes excessive use of caps lock, emoji spam, and repeated pinging of members.",
        consequence: "Automatic slowmode applied. Repeated offences result in temporary mute."
      }
    ]
  },
  creative_collab: {
    name: "Creative Collaboration",
    icon: "\uD83C\uDFA8",
    description: "Rules for building, creating, and sharing together",
    rules: [
      {
        title: "Respect Other People\u2019s Builds and Creations",
        neuroAffirming: "When someone builds or creates something, they have invested time, thought, and energy into it. Griefing, stealing designs, or destroying builds without permission is not just rule-breaking, it is disrespecting someone\u2019s effort and creativity.",
        standard: "Do not modify, destroy, or claim credit for another player\u2019s builds or creations without their explicit permission. Griefing is not tolerated.",
        consequence: "Build restored if possible. First time: Warning and repair. Repeated: Temporary ban from creative areas."
      },
      {
        title: "Ask Before Collaborating",
        neuroAffirming: "Some people love collaborating. Others prefer to work solo. Both are completely valid. Always ask before joining someone\u2019s project, adding to their build, or modifying shared spaces. A quick \u2018mind if I help?\u2019 goes a long way.",
        standard: "Always ask for permission before contributing to, modifying, or joining another player\u2019s project or build area.",
        consequence: "First time: Friendly reminder. Repeated: Restricted to personal build zones until discussed with a moderator."
      },
      {
        title: "Share Resources Fairly",
        neuroAffirming: "Hoarding resources or monopolising shared spaces makes it harder for everyone. If the community provides shared materials, take what you need and leave some for others. If you are unsure what is fair, just ask.",
        standard: "Community resources and shared spaces are for everyone. Do not hoard materials, monopolise shared areas, or take more than your fair share.",
        consequence: "First time: Reminder and resource redistribution. Repeated: Temporary restriction from shared resource areas."
      }
    ]
  },
  moderation_team: {
    name: "Moderation Team Guidelines",
    icon: "\u2699\uFE0F",
    description: "Standards for moderators and server staff",
    rules: [
      {
        title: "Moderate Consistently and Fairly",
        neuroAffirming: "Apply rules the same way for everyone, including friends and regulars. Consistency builds trust. If you are unsure about a situation, ask another moderator before acting. It is better to pause than to be unfair.",
        standard: "Apply all rules consistently regardless of the member\u2019s status, tenure, or personal relationship with staff. When in doubt, consult with other moderators before taking action.",
        consequence: "Moderator review and coaching. Repeated inconsistency may result in temporary removal from the moderation team."
      },
      {
        title: "Explain Your Decisions",
        neuroAffirming: "When you take moderation action, explain why. \u2018Because I said so\u2019 does not build trust. People (especially neurodivergent people) often need to understand the reasoning behind a rule to accept it. A brief explanation prevents most escalations.",
        standard: "All moderation actions should be accompanied by a clear explanation referencing the specific rule that was broken. Provide context for your decisions.",
        consequence: "Moderator feedback and coaching. Consistent failure to explain actions results in moderation privileges review."
      },
      {
        title: "Protect Your Own Wellbeing",
        neuroAffirming: "Moderation is emotionally demanding. You will see difficult content and deal with frustrated people. Take breaks. Tag another moderator in if you are overwhelmed. Your wellbeing is not secondary to the server\u2019s needs.",
        standard: "Moderators should manage their own wellbeing and take breaks when needed. Use the buddy system for handling difficult situations and escalate to senior staff when overwhelmed.",
        consequence: "No consequence. This is a reminder, not a rule. Burnout helps nobody."
      }
    ]
  },
  age_appropriate: {
    name: "Age-Appropriate Boundaries",
    icon: "\uD83D\uDC68\u200D\uD83D\uDC69\u200D\uD83D\uDC67\u200D\uD83D\uDC66",
    description: "Extra protections for communities with younger members",
    rules: [
      {
        title: "Age-Appropriate Content Only",
        neuroAffirming: "This community includes young people. Keep conversations, images, builds, and links appropriate for all ages. If you would not show it to a younger sibling, it probably does not belong here.",
        standard: "All content must be appropriate for the youngest members of the community. No explicit, violent, or mature content of any kind.",
        consequence: "Content removed immediately. First time: Warning. Repeated: Temporary ban with moderator review."
      },
      {
        title: "No Private Messaging Without Parent/Guardian Awareness",
        neuroAffirming: "Adults in this community should not be privately messaging young members without a parent or guardian\u2019s knowledge. This is not about assuming the worst, it is about creating transparent spaces where everyone feels safe.",
        standard: "Direct or private messaging between adults and minors should only occur with parent/guardian awareness and ideally within server-visible channels.",
        consequence: "Immediate review by senior moderators. Restriction of DM privileges. Potential permanent ban depending on context."
      },
      {
        title: "No Pressure to Share Personal Details",
        neuroAffirming: "Nobody here needs to know your age, where you live, what you look like, or what school you go to. If someone keeps asking for personal details after you have said no, that is a red flag, and you should tell a moderator.",
        standard: "Members should never pressure others to share personal information. Requests for photos, location details, or personal contact information outside the platform are prohibited.",
        consequence: "First time: Warning and DM from moderator. Repeated: Temporary ban. Pattern of targeting specific members: Permanent ban and report to platform."
      }
    ]
  }
};
const COMMUNITY_TYPES = [
  { id: "gaming_server", label: "Gaming Server", icon: "\uD83C\uDFAE", examples: "Minecraft, Roblox, Fortnite" },
  { id: "social_chat", label: "Social / Chat Community", icon: "\uD83D\uDCAC", examples: "Discord, Telegram, Slack" },
  { id: "creative_building", label: "Creative / Building Space", icon: "\uD83C\uDFD7\uFE0F", examples: "Minecraft Creative, Roblox Studio" },
  { id: "educational", label: "Educational Space", icon: "\uD83D\uDCDA", examples: "Classroom servers, study groups" },
  { id: "family_kids", label: "Family / Kids", icon: "\uD83D\uDC68\u200D\uD83D\uDC69\u200D\uD83D\uDC67", examples: "Family-friendly servers, youth groups" },
  { id: "streaming", label: "Streaming / Content", icon: "\uD83D\uDCFA", examples: "Twitch, YouTube community" },
  { id: "professional", label: "Professional / Workplace", icon: "\uD83D\uDCBC", examples: "Team servers, CoP, guilds" },
  { id: "other", label: "Other", icon: "\uD83C\uDF10", examples: "Custom community type" },
];
// ── Estus Health Design Tokens ─────────────────
const COLORS = {
  background: "hsl(35, 30%, 92%)",
  foreground: "hsl(20, 25%, 15%)",
  card: "#ffffff",
  primary: "hsl(25, 35%, 35%)",
  primaryLight: "hsl(25, 35%, 45%)",
  primaryFaded: "hsl(25, 35%, 35%, 0.1)",
  secondary: "hsl(35, 20%, 82%)",
  border: "hsl(25, 20%, 75%)",
  muted: "hsl(20, 15%, 40%)",
  danger: "hsl(0, 60%, 45%)",
  success: "hsl(140, 35%, 35%)",
};
// ── Main App ───────────────────────────────────
export default function DigitalCitizenshipBuilder() {
  const [step, setStep] = useState("setup"); // setup | build | preview
  const [communityName, setCommunityName] = useState("");
  const [communityType, setCommunityType] = useState("");
  const [customType, setCustomType] = useState("");
  const [platform, setPlatform] = useState("");
  const [logoFile, setLogoFile] = useState(null);
  const [logoPreview, setLogoPreview] = useState(null);
  const [rules, setRules] = useState([]);
  const [languageMode, setLanguageMode] = useState("neuroAffirming"); // neuroAffirming | standard
  const [showPresetPanel, setShowPresetPanel] = useState(false);
  const [editingRule, setEditingRule] = useState(null);
  const [exportFormat, setExportFormat] = useState(null);
  const previewRef = useRef(null);
  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setLogoFile(file);
      const reader = new FileReader();
      reader.onload = (ev) => setLogoPreview(ev.target.result);
      reader.readAsDataURL(file);
    }
  };
  const addPresetPack = (packId) => {
    const pack = PRESET_PACKS[packId];
    const newRules = pack.rules.map((r, i) => ({
      id: `${packId}_${i}_${Date.now()}`,
      title: r.title,
      description: languageMode === "neuroAffirming" ? r.neuroAffirming : r.standard,
      neuroAffirming: r.neuroAffirming,
      standard: r.standard,
      consequence: r.consequence,
      isPreset: true,
      packName: pack.name,
    }));
    setRules((prev) => [...prev, ...newRules]);
  };
  const addCustomRule = () => {
    const id = `custom_${Date.now()}`;
    setRules((prev) => [
      ...prev,
      {
        id,
        title: "",
        description: "",
        neuroAffirming: "",
        standard: "",
        consequence: "",
        isPreset: false,
        packName: "Custom",
      },
    ]);
    setEditingRule(id);
  };
  const updateRule = (id, field, value) => {
    setRules((prev) =>
      prev.map((r) => (r.id === id ? { ...r, [field]: value } : r))
    );
  };
  const removeRule = (id) => {
    setRules((prev) => prev.filter((r) => r.id !== id));
  };
  const moveRule = (id, direction) => {
    setRules((prev) => {
      const idx = prev.findIndex((r) => r.id === id);
      if (
        (direction === "up" && idx === 0) ||
        (direction === "down" && idx === prev.length - 1)
      )
        return prev;
      const newArr = [...prev];
      const swapIdx = direction === "up" ? idx - 1 : idx + 1;
      [newArr[idx], newArr[swapIdx]] = [newArr[swapIdx], newArr[idx]];
      return newArr;
    });
  };
  // Switch language mode and update displayed descriptions
  const toggleLanguageMode = () => {
    const newMode =
      languageMode === "neuroAffirming" ? "standard" : "neuroAffirming";
    setLanguageMode(newMode);
    setRules((prev) =>
      prev.map((r) => {
        if (r.isPreset) {
          return {
            ...r,
            description:
              newMode === "neuroAffirming" ? r.neuroAffirming : r.standard,
          };
        }
        return r;
      })
    );
  };
  const getDisplayType = () => {
    if (communityType === "other") return customType || "Community";
    return COMMUNITY_TYPES.find((t) => t.id === communityType)?.label || "Community";
  };
  // ── Export: Markdown ──
  const generateMarkdown = () => {
    let md = `# ${communityName || "Community"} Rules\n`;
    md += `**${getDisplayType()}**${platform ? ` | Platform: ${platform}` : ""}\n\n`;
    md += `---\n\n`;
    md += `> These rules exist to keep our community safe, respectful, and enjoyable for everyone.\n> Built with Estus Health Digital Citizenship Tools | www.estushealth.com\n\n`;
    rules.forEach((r, i) => {
      md += `## ${i + 1}. ${r.title}\n\n`;
      md += `${r.description || r.neuroAffirming || r.standard}\n\n`;
      if (r.consequence) {
        md += `**What happens if this rule is broken:**\n${r.consequence}\n\n`;
      }
      md += `---\n\n`;
    });
    md += `\n*Digital Citizenship Rules by Estus Health*\n`;
    md += `*www.estushealth.com | Neuroaffirming Occupational Therapy*\n`;
    return md;
  };
  const downloadMarkdown = () => {
    const md = generateMarkdown();
    const blob = new Blob([md], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${(communityName || "community").replace(/\s+/g, "-").toLowerCase()}-rules.md`;
    a.click();
    URL.revokeObjectURL(url);
  };
  // ── Canvas rendering helpers ──
  function measureWrappedText(ctx, text, maxWidth, fontSize, fontFamily, lineHeight) {
    ctx.font = `${fontSize}px "${fontFamily}"`;
    const words = text.split(" ");
    const lines = [];
    let currentLine = "";

    for (const word of words) {
      const testLine = currentLine ? `${currentLine} ${word}` : word;
      if (ctx.measureText(testLine).width > maxWidth && currentLine) {
        lines.push(currentLine);
        currentLine = word;
      } else {
        currentLine = testLine;
      }
    }
    if (currentLine) lines.push(currentLine);

    return {
      lines,
      height: lines.length * (fontSize * lineHeight),
    };
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  async function ensureFontsLoaded() {
    await document.fonts.ready;
    const required = ["Oswald", "Libre Baskerville", "Inter"];
    for (const family of required) {
      if (!document.fonts.check(`16px "${family}"`)) {
        console.warn(`Font ${family} not available, falling back`);
      }
    }
  }

  async function renderRulesToCanvas({ name, type, plat, rulesList, langMode, logoDataUrl }) {
    await ensureFontsLoaded();

    const SCALE = 2;
    const WIDTH = 1200;
    const PADDING = 60;
    const CONTENT_WIDTH = WIDTH - (PADDING * 2);

    const C = {
      background: "#EDE6DB",
      foreground: "#302318",
      primary: "#7A5438",
      primaryFaded: "rgba(122, 84, 56, 0.1)",
      card: "#FFFFFF",
      border: "#C4AD96",
      muted: "#6B5A4D",
    };

    // Measure pass to calculate total height
    const mCanvas = document.createElement("canvas");
    mCanvas.width = 1;
    mCanvas.height = 1;
    const mCtx = mCanvas.getContext("2d");

    let totalHeight = PADDING;
    totalHeight += logoDataUrl ? 88 + 16 : 0; // logo + gap
    totalHeight += 52 + 28 + 32 + 24; // title, subtitle, type, divider

    // Intro box
    const introText = "These rules exist to keep our community safe, respectful, and enjoyable for everyone. Every rule includes an explanation of why it matters, because understanding the reason behind a rule makes it easier to follow and helps us all take ownership of our shared space.";
    const introMeasure = measureWrappedText(mCtx, introText, CONTENT_WIDTH - 52, 14, "Libre Baskerville", 1.7);
    totalHeight += introMeasure.height + 40 + 32;

    for (const rule of rulesList) {
      totalHeight += 40; // number + title
      const desc = rule.description || rule.neuroAffirming || rule.standard || "";
      if (desc) {
        totalHeight += measureWrappedText(mCtx, desc, CONTENT_WIDTH - 64, 14, "Inter", 1.8).height + 8;
      }
      if (rule.consequence) {
        totalHeight += 8;
        totalHeight += measureWrappedText(mCtx, rule.consequence, CONTENT_WIDTH - 96, 13, "Inter", 1.6).height + 52;
        totalHeight += 20;
      }
      totalHeight += 32; // divider gap
    }

    totalHeight += 160; // footer
    totalHeight += PADDING;

    // Create canvas
    const canvas = document.createElement("canvas");
    canvas.width = WIDTH * SCALE;
    canvas.height = totalHeight * SCALE;
    const ctx = canvas.getContext("2d");
    ctx.scale(SCALE, SCALE);

    // Background
    ctx.fillStyle = C.background;
    ctx.fillRect(0, 0, WIDTH, totalHeight);

    let y = PADDING;

    function drawWrappedText(text, x, startY, maxWidth, fontSize, fontFamily, fontWeight, color, lineHeightMul) {
      ctx.font = `${fontWeight || ""} ${fontSize}px "${fontFamily}"`.trim();
      ctx.fillStyle = color;
      const { lines } = measureWrappedText(ctx, text, maxWidth, fontSize, fontFamily, lineHeightMul);
      const lh = fontSize * lineHeightMul;
      for (let i = 0; i < lines.length; i++) {
        ctx.fillText(lines[i], x, startY + fontSize + (i * lh));
      }
      return startY + lines.length * lh;
    }

    // Header - Logo
    if (logoDataUrl) {
      const img = new Image();
      img.src = logoDataUrl;
      await new Promise((r) => { img.onload = r; img.onerror = r; });
      const logoSize = 72;
      ctx.drawImage(img, (WIDTH - logoSize) / 2, y, logoSize, logoSize);
      y += logoSize + 16;
    }

    // Community name
    ctx.font = '700 36px "Oswald"';
    ctx.fillStyle = C.foreground;
    ctx.textAlign = "center";
    ctx.fillText(name.toUpperCase(), WIDTH / 2, y + 36);
    y += 52;

    // Subtitle
    ctx.font = '600 16px "Oswald"';
    ctx.fillStyle = C.primary;
    ctx.fillText("COMMUNITY RULES & CODE OF CONDUCT", WIDTH / 2, y + 16);
    y += 28;

    // Type + platform
    ctx.font = 'italic 14px "Libre Baskerville"';
    ctx.fillStyle = C.muted;
    ctx.fillText(type + (plat ? ` | ${plat}` : ""), WIDTH / 2, y + 14);
    y += 32;

    // Divider
    ctx.strokeStyle = C.primary;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(PADDING, y);
    ctx.lineTo(WIDTH - PADDING, y);
    ctx.stroke();
    y += 24;

    ctx.textAlign = "left";

    // Intro box
    const introM = measureWrappedText(ctx, introText, CONTENT_WIDTH - 52, 14, "Libre Baskerville", 1.7);
    const introBoxH = introM.height + 40;
    ctx.fillStyle = C.card;
    roundRect(ctx, PADDING, y, CONTENT_WIDTH, introBoxH, 10);
    ctx.fill();
    ctx.fillStyle = C.primary;
    ctx.fillRect(PADDING, y, 4, introBoxH);
    y = drawWrappedText(introText, PADDING + 28, y + 16, CONTENT_WIDTH - 52, 14, "Libre Baskerville", "italic", C.foreground, 1.7);
    y += 32;

    // Rules
    for (let i = 0; i < rulesList.length; i++) {
      const rule = rulesList[i];
      const ruleNum = String(i + 1).padStart(2, "0");

      // Rule number
      ctx.font = '700 32px "Oswald"';
      ctx.fillStyle = C.primary;
      ctx.globalAlpha = 0.3;
      ctx.fillText(ruleNum, PADDING, y + 32);
      ctx.globalAlpha = 1;

      // Rule title
      ctx.font = '600 18px "Oswald"';
      ctx.fillStyle = C.foreground;
      ctx.fillText(rule.title.toUpperCase(), PADDING + 64, y + 22);
      y += 40;

      // Description
      const desc = rule.description || rule.neuroAffirming || rule.standard || "";
      if (desc) {
        y = drawWrappedText(desc, PADDING + 64, y, CONTENT_WIDTH - 64, 14, "Inter", "400", C.foreground, 1.8);
        y += 8;
      }

      // Consequence
      if (rule.consequence) {
        y += 8;
        const consM = measureWrappedText(ctx, rule.consequence, CONTENT_WIDTH - 96, 13, "Inter", 1.6);
        const consBoxH = consM.height + 52;
        ctx.fillStyle = C.primaryFaded;
        roundRect(ctx, PADDING + 64, y, CONTENT_WIDTH - 64, consBoxH, 8);
        ctx.fill();
        ctx.font = '600 12px "Oswald"';
        ctx.fillStyle = C.primary;
        ctx.fillText("WHAT HAPPENS IF THIS RULE IS BROKEN", PADDING + 80, y + 18);
        y = drawWrappedText(rule.consequence, PADDING + 80, y + 28, CONTENT_WIDTH - 96, 13, "Inter", "400", C.muted, 1.6);
        y += 20;
      }

      // Divider
      if (i < rulesList.length - 1) {
        y += 12;
        ctx.strokeStyle = C.border;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(PADDING, y);
        ctx.lineTo(WIDTH - PADDING, y);
        ctx.stroke();
        y += 20;
      }
    }

    // Footer
    y += 32;
    ctx.strokeStyle = C.primary;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(PADDING, y);
    ctx.lineTo(WIDTH - PADDING, y);
    ctx.stroke();
    y += 24;

    ctx.textAlign = "center";

    // E logo box
    ctx.fillStyle = C.primary;
    roundRect(ctx, (WIDTH - 36) / 2, y, 36, 36, 8);
    ctx.fill();
    ctx.font = '700 18px "Oswald"';
    ctx.fillStyle = C.background;
    ctx.fillText("E", WIDTH / 2, y + 26);
    y += 48;

    ctx.font = '600 14px "Oswald"';
    ctx.fillStyle = C.foreground;
    ctx.fillText("ESTUS HEALTH", WIDTH / 2, y);
    y += 16;

    ctx.font = 'italic 13px "Libre Baskerville"';
    ctx.fillStyle = C.muted;
    ctx.fillText("Rules designed with care. Communities built to last.", WIDTH / 2, y);
    y += 18;

    ctx.font = '400 11px "Inter"';
    ctx.fillText("www.estushealth.com | Neuroaffirming Occupational Therapy", WIDTH / 2, y);
    y += 16;

    const modeLabel = langMode === "neuroAffirming" ? "Neuroaffirming" : "Standard";
    ctx.font = '400 10px "Inter"';
    ctx.globalAlpha = 0.6;
    ctx.fillText(`Created with Estus Health Digital Citizenship Tools | Language mode: ${modeLabel}`, WIDTH / 2, y);
    ctx.globalAlpha = 1;

    return canvas;
  }

  // ── Export: JPEG (Canvas API) ──
  const downloadJPEG = async () => {
    const canvas = await renderRulesToCanvas({
      name: communityName,
      type: getDisplayType(),
      plat: platform,
      rulesList: rules,
      langMode: languageMode,
      logoDataUrl: logoPreview,
    });
    const link = document.createElement("a");
    link.download = `${(communityName || "community").replace(/\s+/g, "-").toLowerCase()}-rules.jpg`;
    link.href = canvas.toDataURL("image/jpeg", 0.95);
    link.click();
  };
  // ── Export: PDF (jsPDF) ──
  async function loadJsPDF() {
    if (window.jspdf) return window.jspdf.jsPDF;
    const script = document.createElement("script");
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.2/jspdf.umd.min.js";
    document.head.appendChild(script);
    await new Promise((r) => { script.onload = r; });
    return window.jspdf.jsPDF;
  }

  const downloadPDF = async () => {
    const JsPDF = await loadJsPDF();
    const doc = new JsPDF({ unit: "mm", format: "a4" });

    const PAGE_WIDTH = 210;
    const PAGE_HEIGHT = 297;
    const MARGIN = 25;
    const CONTENT_W = PAGE_WIDTH - (MARGIN * 2);

    const C = {
      foreground: [48, 35, 24],
      primary: [122, 84, 56],
      muted: [107, 90, 77],
      primaryFaded: [245, 238, 230],
      background: [237, 230, 219],
    };

    let y = MARGIN;

    function checkPageBreak(neededHeight) {
      if (y + neededHeight > PAGE_HEIGHT - MARGIN) {
        doc.addPage();
        y = MARGIN;
        return true;
      }
      return false;
    }

    // Header
    doc.setFont("helvetica", "bold");
    doc.setFontSize(28);
    doc.setTextColor(...C.foreground);
    doc.text(communityName.toUpperCase(), PAGE_WIDTH / 2, y + 10, { align: "center" });
    y += 18;

    doc.setFontSize(12);
    doc.setTextColor(...C.primary);
    doc.text("COMMUNITY RULES & CODE OF CONDUCT", PAGE_WIDTH / 2, y, { align: "center" });
    y += 8;

    doc.setFont("times", "italic");
    doc.setFontSize(11);
    doc.setTextColor(...C.muted);
    const typeLabel = getDisplayType() + (platform ? ` | ${platform}` : "");
    doc.text(typeLabel, PAGE_WIDTH / 2, y, { align: "center" });
    y += 8;

    // Divider
    doc.setDrawColor(...C.primary);
    doc.setLineWidth(0.5);
    doc.line(MARGIN, y, PAGE_WIDTH - MARGIN, y);
    y += 10;

    // Intro
    const introText = "These rules exist to keep our community safe, respectful, and enjoyable for everyone. Every rule includes an explanation of why it matters, because understanding the reason behind a rule makes it easier to follow and helps us all take ownership of our shared space.";

    doc.setFont("times", "italic");
    doc.setFontSize(10);
    doc.setTextColor(...C.foreground);

    const introLines = doc.splitTextToSize(introText, CONTENT_W - 10);
    const introH = introLines.length * 5 + 8;

    doc.setFillColor(...C.primaryFaded);
    doc.roundedRect(MARGIN, y - 2, CONTENT_W, introH, 2, 2, "F");
    doc.setFillColor(...C.primary);
    doc.rect(MARGIN, y - 2, 1.5, introH, "F");

    y += 4;
    for (const line of introLines) {
      doc.text(line, MARGIN + 6, y);
      y += 5;
    }
    y += 8;

    // Rules
    for (let i = 0; i < rules.length; i++) {
      const rule = rules[i];
      const ruleNum = String(i + 1).padStart(2, "0");
      const desc = rule.description || rule.neuroAffirming || rule.standard || "";

      // Estimate height for page break check
      doc.setFontSize(10);
      const descLines = doc.splitTextToSize(desc, CONTENT_W - 20);
      let ruleHeight = 16 + (descLines.length * 4.5);
      if (rule.consequence) {
        const consLines = doc.splitTextToSize(rule.consequence, CONTENT_W - 28);
        ruleHeight += 16 + (consLines.length * 4);
      }

      if (y + ruleHeight > PAGE_HEIGHT - MARGIN && y > MARGIN + 40) {
        doc.addPage();
        y = MARGIN;
      }

      // Rule number (faded)
      doc.setFont("helvetica", "bold");
      doc.setFontSize(24);
      doc.setTextColor(200, 185, 170);
      doc.text(ruleNum, MARGIN, y + 8);

      // Rule title
      doc.setFont("helvetica", "bold");
      doc.setFontSize(13);
      doc.setTextColor(...C.foreground);
      doc.text(rule.title.toUpperCase(), MARGIN + 18, y + 4);
      y += 12;

      // Description
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.setTextColor(...C.foreground);
      for (const line of descLines) {
        checkPageBreak(5);
        doc.text(line, MARGIN + 18, y);
        y += 4.5;
      }
      y += 4;

      // Consequence
      if (rule.consequence) {
        const consLines = doc.splitTextToSize(rule.consequence, CONTENT_W - 28);
        const consH = 10 + (consLines.length * 4);

        checkPageBreak(consH + 4);

        doc.setFillColor(...C.primaryFaded);
        doc.roundedRect(MARGIN + 18, y - 2, CONTENT_W - 18, consH, 1.5, 1.5, "F");

        doc.setFont("helvetica", "bold");
        doc.setFontSize(8);
        doc.setTextColor(...C.primary);
        doc.text("WHAT HAPPENS IF THIS RULE IS BROKEN", MARGIN + 22, y + 4);
        y += 8;

        doc.setFont("helvetica", "normal");
        doc.setFontSize(9);
        doc.setTextColor(...C.muted);
        for (const line of consLines) {
          doc.text(line, MARGIN + 22, y);
          y += 4;
        }
        y += 4;
      }

      // Divider
      if (i < rules.length - 1) {
        y += 4;
        doc.setDrawColor(...C.muted);
        doc.setLineWidth(0.2);
        doc.line(MARGIN, y, PAGE_WIDTH - MARGIN, y);
        y += 8;
      }
    }

    // Footer
    y += 12;
    checkPageBreak(40);

    doc.setDrawColor(...C.primary);
    doc.setLineWidth(0.5);
    doc.line(MARGIN, y, PAGE_WIDTH - MARGIN, y);
    y += 12;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(...C.foreground);
    doc.text("ESTUS HEALTH", PAGE_WIDTH / 2, y, { align: "center" });
    y += 5;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(...C.muted);
    doc.text("Digital Citizenship Training", PAGE_WIDTH / 2, y, { align: "center" });
    y += 6;

    doc.setFont("times", "italic");
    doc.setFontSize(10);
    doc.text("Rules designed with care. Communities built to last.", PAGE_WIDTH / 2, y, { align: "center" });
    y += 6;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.text("www.estushealth.com | Neuroaffirming Occupational Therapy", PAGE_WIDTH / 2, y, { align: "center" });
    y += 5;

    const modeLabel = languageMode === "neuroAffirming" ? "Neuroaffirming" : "Standard";
    doc.setFontSize(7);
    doc.setTextColor(180, 170, 160);
    doc.text(`Created with Estus Health Digital Citizenship Tools | Language mode: ${modeLabel}`, PAGE_WIDTH / 2, y, { align: "center" });

    doc.save(`${(communityName || "community").replace(/\s+/g, "-").toLowerCase()}-rules.pdf`);
  };
  // ── Styles ──
  const s = {
    page: {
      minHeight: "100vh",
      background: COLORS.background,
      fontFamily: "'Inter', sans-serif",
      color: COLORS.foreground,
    },
    header: {
      background: COLORS.foreground,
      padding: "20px 32px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 16,
      flexWrap: "wrap",
    },
    headerLeft: {
      display: "flex",
      alignItems: "center",
      gap: 14,
    },
    logo: {
      width: 40,
      height: 40,
      background: COLORS.primary,
      borderRadius: 8,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: COLORS.background,
      fontFamily: "'Oswald', sans-serif",
      fontWeight: 700,
      fontSize: 22,
    },
    headerTitle: {
      color: COLORS.background,
      fontFamily: "'Oswald', sans-serif",
      fontSize: 18,
      fontWeight: 600,
      textTransform: "uppercase",
      letterSpacing: "0.08em",
    },
    headerSub: {
      color: COLORS.secondary,
      fontSize: 12,
      fontFamily: "'Libre Baskerville', serif",
      fontStyle: "italic",
    },
    nav: {
      display: "flex",
      gap: 8,
    },
    navBtn: (active) => ({
      padding: "8px 20px",
      borderRadius: 8,
      border: "none",
      cursor: rules.length === 0 && !active ? "not-allowed" : "pointer",
      fontFamily: "'Oswald', sans-serif",
      fontSize: 13,
      textTransform: "uppercase",
      letterSpacing: "0.06em",
      fontWeight: 500,
      background: active ? COLORS.primary : "transparent",
      color: active ? COLORS.background : COLORS.secondary,
      opacity: rules.length === 0 && !active ? 0.4 : 1,
      transition: "all 0.2s",
    }),
    container: {
      maxWidth: 1280,
      margin: "0 auto",
      padding: "40px 24px",
    },
    heroSection: {
      textAlign: "center",
      marginBottom: 48,
    },
    eyebrow: {
      fontFamily: "'Oswald', sans-serif",
      fontSize: 12,
      textTransform: "uppercase",
      letterSpacing: "0.15em",
      color: COLORS.primary,
      marginBottom: 12,
      fontWeight: 500,
    },
    h1: {
      fontFamily: "'Oswald', sans-serif",
      fontSize: 42,
      fontWeight: 700,
      lineHeight: 1.05,
      marginBottom: 16,
      color: COLORS.foreground,
    },
    subtitle: {
      fontFamily: "'Libre Baskerville', serif",
      fontSize: 18,
      fontStyle: "italic",
      color: `${COLORS.foreground}cc`,
      marginBottom: 8,
      maxWidth: 600,
      marginLeft: "auto",
      marginRight: "auto",
      lineHeight: 1.5,
    },
    card: {
      background: COLORS.card,
      borderRadius: 12,
      padding: 28,
      border: `1px solid ${COLORS.border}`,
      marginBottom: 20,
      boxShadow: "0 2px 12px rgba(139,90,60,0.06)",
    },
    input: {
      width: "100%",
      padding: "12px 16px",
      borderRadius: 8,
      border: `1.5px solid ${COLORS.border}`,
      fontFamily: "'Inter', sans-serif",
      fontSize: 15,
      color: COLORS.foreground,
      background: COLORS.card,
      outline: "none",
      transition: "border-color 0.2s",
    },
    label: {
      display: "block",
      fontFamily: "'Oswald', sans-serif",
      fontSize: 12,
      textTransform: "uppercase",
      letterSpacing: "0.1em",
      color: COLORS.muted,
      marginBottom: 8,
      fontWeight: 500,
    },
    textarea: {
      width: "100%",
      padding: "12px 16px",
      borderRadius: 8,
      border: `1.5px solid ${COLORS.border}`,
      fontFamily: "'Inter', sans-serif",
      fontSize: 14,
      color: COLORS.foreground,
      background: COLORS.card,
      outline: "none",
      resize: "vertical",
      minHeight: 80,
      lineHeight: 1.6,
    },
    btnPrimary: {
      padding: "12px 28px",
      borderRadius: 8,
      border: "none",
      cursor: "pointer",
      fontFamily: "'Oswald', sans-serif",
      fontSize: 14,
      textTransform: "uppercase",
      letterSpacing: "0.06em",
      fontWeight: 600,
      background: COLORS.primary,
      color: COLORS.background,
      transition: "all 0.2s",
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
    },
    btnOutline: {
      padding: "12px 28px",
      borderRadius: 8,
      border: `2px solid ${COLORS.primary}`,
      cursor: "pointer",
      fontFamily: "'Oswald', sans-serif",
      fontSize: 14,
      textTransform: "uppercase",
      letterSpacing: "0.06em",
      fontWeight: 600,
      background: "transparent",
      color: COLORS.primary,
      transition: "all 0.2s",
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
    },
    btnSmall: {
      padding: "6px 14px",
      borderRadius: 6,
      border: "none",
      cursor: "pointer",
      fontFamily: "'Inter', sans-serif",
      fontSize: 12,
      fontWeight: 500,
      background: COLORS.primaryFaded,
      color: COLORS.primary,
      transition: "all 0.2s",
    },
    btnDanger: {
      padding: "6px 14px",
      borderRadius: 6,
      border: "none",
      cursor: "pointer",
      fontFamily: "'Inter', sans-serif",
      fontSize: 12,
      fontWeight: 500,
      background: "hsl(0, 60%, 95%)",
      color: COLORS.danger,
      transition: "all 0.2s",
    },
    grid2: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
      gap: 16,
    },
    toggle: (active) => ({
      padding: "10px 24px",
      borderRadius: 8,
      border: `2px solid ${active ? COLORS.primary : COLORS.border}`,
      cursor: "pointer",
      fontFamily: "'Inter', sans-serif",
      fontSize: 13,
      fontWeight: 500,
      background: active ? COLORS.primaryFaded : COLORS.card,
      color: active ? COLORS.primary : COLORS.muted,
      transition: "all 0.2s",
    }),
    badge: {
      display: "inline-block",
      padding: "3px 10px",
      borderRadius: 20,
      fontSize: 11,
      fontWeight: 600,
      fontFamily: "'Inter', sans-serif",
      background: COLORS.primaryFaded,
      color: COLORS.primary,
    },
    sectionTitle: {
      fontFamily: "'Oswald', sans-serif",
      fontSize: 22,
      fontWeight: 600,
      marginBottom: 20,
      textTransform: "uppercase",
      letterSpacing: "0.04em",
    },
  };
  // ── SETUP STEP ──
  const SetupStep = () => (
    <div style={s.container}>
      <div style={s.heroSection}>
        <p style={s.eyebrow}>Digital Citizenship Tools</p>
        <h1 style={s.h1}>
          Build Your Community Rules
        </h1>
        <p style={s.subtitle}>
          Rules that explain the &ldquo;why&rdquo; build communities people actually want to be part of.
        </p>
      </div>
      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        <div style={s.card}>
          <div style={{ marginBottom: 24 }}>
            <label style={s.label}>Community Name</label>
            <input
              style={s.input}
              value={communityName}
              onChange={(e) => setCommunityName(e.target.value)}
              placeholder="e.g. The Estus Realm, Room 7B's Server"
            />
          </div>
          <div style={{ marginBottom: 24 }}>
            <label style={s.label}>Community Type</label>
            <div style={{ ...s.grid2, gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))" }}>
              {COMMUNITY_TYPES.map((type) => (
                <button
                  key={type.id}
                  style={{
                    ...s.toggle(communityType === type.id),
                    textAlign: "left",
                    display: "flex",
                    flexDirection: "column",
                    gap: 4,
                    padding: "14px 18px",
                  }}
                  onClick={() => setCommunityType(type.id)}
                >
                  <span style={{ fontSize: 20 }}>{type.icon}</span>
                  <span style={{ fontWeight: 600, fontSize: 14 }}>{type.label}</span>
                  <span style={{ fontSize: 11, opacity: 0.6 }}>{type.examples}</span>
                </button>
              ))}
            </div>
            {communityType === "other" && (
              <input
                style={{ ...s.input, marginTop: 12 }}
                value={customType}
                onChange={(e) => setCustomType(e.target.value)}
                placeholder="Describe your community type..."
              />
            )}
          </div>
          <div style={{ marginBottom: 24 }}>
            <label style={s.label}>Platform (Optional)</label>
            <input
              style={s.input}
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
              placeholder="e.g. Discord, Minecraft Server, Roblox"
            />
          </div>
          <div style={{ marginBottom: 24 }}>
            <label style={s.label}>Community Logo (Optional)</label>
            <div
              style={{
                border: `2px dashed ${COLORS.border}`,
                borderRadius: 12,
                padding: 32,
                textAlign: "center",
                cursor: "pointer",
                background: logoPreview ? "transparent" : COLORS.primaryFaded,
                position: "relative",
                overflow: "hidden",
              }}
              onClick={() => document.getElementById("logo-upload").click()}
            >
              {logoPreview ? (
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 16 }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={logoPreview}
                    alt="Logo preview"
                    style={{ width: 64, height: 64, objectFit: "contain", borderRadius: 8 }}
                  />
                  <div style={{ textAlign: "left" }}>
                    <p style={{ fontWeight: 600, fontSize: 14 }}>Logo uploaded</p>
                    <p style={{ fontSize: 12, color: COLORS.muted }}>Click to change</p>
                  </div>
                </div>
              ) : (
                <>
                  <p style={{ fontSize: 32, marginBottom: 8 }}>{"\uD83D\uDCF7"}</p>
                  <p style={{ fontSize: 14, fontWeight: 500, color: COLORS.muted }}>
                    Click to upload your community logo
                  </p>
                  <p style={{ fontSize: 12, color: COLORS.muted, marginTop: 4 }}>
                    PNG, JPG, or SVG. Will appear on your rules document.
                  </p>
                </>
              )}
              <input
                id="logo-upload"
                type="file"
                accept="image/*"
                onChange={handleLogoUpload}
                style={{ display: "none" }}
              />
            </div>
          </div>
          <div style={{ marginBottom: 24 }}>
            <label style={s.label}>Language Style</label>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <button
                style={s.toggle(languageMode === "neuroAffirming")}
                onClick={() => {
                  if (languageMode !== "neuroAffirming") toggleLanguageMode();
                }}
              >
                <span style={{ display: "block", fontWeight: 600 }}>Neuroaffirming</span>
                <span style={{ display: "block", fontSize: 11, opacity: 0.7, marginTop: 2 }}>
                  Warm, explanatory, strengths-based
                </span>
              </button>
              <button
                style={s.toggle(languageMode === "standard")}
                onClick={() => {
                  if (languageMode !== "standard") toggleLanguageMode();
                }}
              >
                <span style={{ display: "block", fontWeight: 600 }}>Standard</span>
                <span style={{ display: "block", fontSize: 11, opacity: 0.7, marginTop: 2 }}>
                  Direct, concise, conventional
                </span>
              </button>
            </div>
          </div>
          <div style={{ textAlign: "center", paddingTop: 8 }}>
            <button
              style={{
                ...s.btnPrimary,
                opacity: communityName && communityType ? 1 : 0.4,
                cursor: communityName && communityType ? "pointer" : "not-allowed",
                padding: "14px 40px",
                fontSize: 16,
              }}
              onClick={() => communityName && communityType && setStep("build")}
            >
              Start Building Rules &rarr;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
  // ── BUILD STEP ──
  const BuildStep = () => (
    <div style={s.container}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32, flexWrap: "wrap", gap: 16 }}>
        <div>
          <h2 style={s.sectionTitle}>{communityName} Rules</h2>
          <p style={{ fontSize: 14, color: COLORS.muted }}>
            {rules.length} rule{rules.length !== 1 ? "s" : ""} added | {getDisplayType()}
            {platform ? ` | ${platform}` : ""}
          </p>
        </div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button
            style={s.btnOutline}
            onClick={() => setShowPresetPanel(!showPresetPanel)}
          >
            {showPresetPanel ? "Hide" : "\uD83D\uDCE6 Preset Packs"}
          </button>
          <button style={s.btnPrimary} onClick={addCustomRule}>
            + Custom Rule
          </button>
        </div>
      </div>
      {/* Language Toggle */}
      <div
        style={{
          ...s.card,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "16px 24px",
          marginBottom: 24,
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <div>
          <span style={{ fontWeight: 600, fontSize: 14 }}>Language Mode: </span>
          <span style={{ ...s.badge, marginLeft: 8 }}>
            {languageMode === "neuroAffirming" ? "Neuroaffirming" : "Standard"}
          </span>
        </div>
        <button style={s.btnSmall} onClick={toggleLanguageMode}>
          Switch to {languageMode === "neuroAffirming" ? "Standard" : "Neuroaffirming"}
        </button>
      </div>
      {/* Preset Packs Panel */}
      {showPresetPanel && (
        <div style={{ ...s.card, marginBottom: 32, background: COLORS.primaryFaded, border: `2px solid ${COLORS.primary}30` }}>
          <h3 style={{ ...s.sectionTitle, fontSize: 16, marginBottom: 16 }}>
            Preset Rule Packs
          </h3>
          <p style={{ fontSize: 13, color: COLORS.muted, marginBottom: 20 }}>
            Add curated rule packs designed by occupational therapists. Each rule includes the reasoning behind it.
          </p>
          <div style={s.grid2}>
            {Object.entries(PRESET_PACKS).map(([id, pack]) => (
              <div
                key={id}
                style={{
                  background: COLORS.card,
                  borderRadius: 10,
                  padding: 20,
                  border: `1px solid ${COLORS.border}`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                  <span style={{ fontSize: 24 }}>{pack.icon}</span>
                  <div>
                    <h4 style={{ fontFamily: "'Oswald', sans-serif", fontSize: 15, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.04em" }}>
                      {pack.name}
                    </h4>
                    <p style={{ fontSize: 11, color: COLORS.muted }}>
                      {pack.rules.length} rules
                    </p>
                  </div>
                </div>
                <p style={{ fontSize: 13, color: COLORS.muted, marginBottom: 14, lineHeight: 1.5 }}>
                  {pack.description}
                </p>
                <button style={s.btnSmall} onClick={() => addPresetPack(id)}>
                  + Add Pack
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Rules List */}
      {rules.length === 0 ? (
        <div style={{ ...s.card, textAlign: "center", padding: 60 }}>
          <p style={{ fontSize: 40, marginBottom: 16 }}>{"\uD83D\uDCCB"}</p>
          <p style={{ fontFamily: "'Oswald', sans-serif", fontSize: 18, fontWeight: 600, marginBottom: 8, textTransform: "uppercase" }}>
            No rules yet
          </p>
          <p style={{ fontSize: 14, color: COLORS.muted, marginBottom: 24, maxWidth: 400, margin: "0 auto 24px" }}>
            Start with a preset pack or create your own custom rules. Every rule includes the reasoning behind it, so your community understands the &ldquo;why.&rdquo;
          </p>
          <button style={s.btnPrimary} onClick={() => setShowPresetPanel(true)}>
            Browse Preset Packs
          </button>
        </div>
      ) : (
        <div>
          {rules.map((rule, idx) => (
            <div key={rule.id} style={{ ...s.card, position: "relative" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  marginBottom: 16,
                  flexWrap: "wrap",
                  gap: 8,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span
                    style={{
                      fontFamily: "'Oswald', sans-serif",
                      fontSize: 28,
                      fontWeight: 700,
                      color: COLORS.primary,
                      opacity: 0.4,
                      minWidth: 40,
                    }}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  {editingRule === rule.id ? (
                    <input
                      style={{ ...s.input, fontWeight: 600, fontSize: 16 }}
                      value={rule.title}
                      onChange={(e) => updateRule(rule.id, "title", e.target.value)}
                      placeholder="Rule title..."
                      autoFocus
                    />
                  ) : (
                    <h3
                      style={{
                        fontFamily: "'Oswald', sans-serif",
                        fontSize: 17,
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: "0.03em",
                        cursor: "pointer",
                      }}
                      onClick={() => setEditingRule(rule.id)}
                    >
                      {rule.title || "Untitled Rule (click to edit)"}
                    </h3>
                  )}
                </div>
                <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                  <span style={s.badge}>{rule.packName}</span>
                  <button
                    style={s.btnSmall}
                    onClick={() => moveRule(rule.id, "up")}
                    title="Move up"
                  >
                    {"\u2191"}
                  </button>
                  <button
                    style={s.btnSmall}
                    onClick={() => moveRule(rule.id, "down")}
                    title="Move down"
                  >
                    {"\u2193"}
                  </button>
                  <button
                    style={s.btnSmall}
                    onClick={() =>
                      setEditingRule(editingRule === rule.id ? null : rule.id)
                    }
                  >
                    {editingRule === rule.id ? "Done" : "Edit"}
                  </button>
                  <button
                    style={s.btnDanger}
                    onClick={() => removeRule(rule.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
              {editingRule === rule.id ? (
                <div style={{ display: "flex", flexDirection: "column", gap: 16, paddingLeft: 52 }}>
                  <div>
                    <label style={s.label}>Rule Description / Reason</label>
                    <textarea
                      style={s.textarea}
                      value={rule.description}
                      onChange={(e) =>
                        updateRule(rule.id, "description", e.target.value)
                      }
                      placeholder="Explain the rule and why it exists..."
                      rows={4}
                    />
                  </div>
                  <div>
                    <label style={s.label}>Consequence (What happens if broken)</label>
                    <textarea
                      style={s.textarea}
                      value={rule.consequence}
                      onChange={(e) =>
                        updateRule(rule.id, "consequence", e.target.value)
                      }
                      placeholder="Describe the graduated consequence..."
                      rows={3}
                    />
                  </div>
                </div>
              ) : (
                <div style={{ paddingLeft: 52 }}>
                  <p style={{ fontSize: 14, color: COLORS.foreground, lineHeight: 1.7, marginBottom: 12 }}>
                    {rule.description || rule.neuroAffirming || rule.standard || (
                      <span style={{ color: COLORS.muted, fontStyle: "italic" }}>No description yet. Click Edit to add one.</span>
                    )}
                  </p>
                  {rule.consequence && (
                    <p style={{ fontSize: 13, color: COLORS.muted, lineHeight: 1.6, borderTop: `1px solid ${COLORS.border}`, paddingTop: 10 }}>
                      <strong>Consequence:</strong> {rule.consequence}
                    </p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
      {rules.length > 0 && (
        <div style={{ textAlign: "center", marginTop: 32 }}>
          <button
            style={{ ...s.btnPrimary, padding: "14px 40px", fontSize: 16 }}
            onClick={() => setStep("preview")}
          >
            Preview &amp; Export &rarr;
          </button>
        </div>
      )}
    </div>
  );
  // ── PREVIEW / EXPORT STEP ──
  const PreviewStep = () => (
    <div style={s.container}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32, flexWrap: "wrap", gap: 16 }}>
        <div>
          <h2 style={s.sectionTitle}>Preview &amp; Export</h2>
          <p style={{ fontSize: 14, color: COLORS.muted }}>
            Review your rules document, then export in your preferred format.
          </p>
        </div>
        <button style={s.btnOutline} onClick={() => setStep("build")}>
          &larr; Back to Edit
        </button>
      </div>
      {/* Export Buttons */}
      <div style={{ ...s.card, display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", padding: "20px 28px" }}>
        <button style={s.btnPrimary} onClick={downloadPDF}>
          {"\uD83D\uDCC4"} Export PDF
        </button>
        <button style={s.btnPrimary} onClick={downloadMarkdown}>
          {"\uD83D\uDCDD"} Export Markdown
        </button>
        <button style={s.btnPrimary} onClick={downloadJPEG}>
          {"\uD83D\uDDBC\uFE0F"} Export JPEG
        </button>
      </div>
      {/* Preview */}
      <div
        ref={previewRef}
        style={{
          background: COLORS.background,
          borderRadius: 12,
          padding: 48,
          border: `2px solid ${COLORS.border}`,
          marginTop: 24,
          maxWidth: 800,
          marginLeft: "auto",
          marginRight: "auto",
        }}
      >
        {/* Document Header */}
        <div style={{ textAlign: "center", marginBottom: 40, paddingBottom: 32, borderBottom: `2px solid ${COLORS.primary}` }}>
          {logoPreview && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={logoPreview}
              alt="Community logo"
              style={{ width: 72, height: 72, objectFit: "contain", borderRadius: 12, marginBottom: 16 }}
            />
          )}
          <h1
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: 36,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.04em",
              color: COLORS.foreground,
              marginBottom: 8,
            }}
          >
            {communityName}
          </h1>
          <p
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: 16,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              color: COLORS.primary,
              marginBottom: 12,
            }}
          >
            Community Rules &amp; Code of Conduct
          </p>
          <p style={{ fontFamily: "'Libre Baskerville', serif", fontSize: 14, fontStyle: "italic", color: COLORS.muted }}>
            {getDisplayType()}{platform ? ` | ${platform}` : ""}
          </p>
        </div>
        {/* Introduction */}
        <div
          style={{
            background: COLORS.card,
            borderRadius: 10,
            padding: 24,
            marginBottom: 32,
            borderLeft: `4px solid ${COLORS.primary}`,
          }}
        >
          <p style={{ fontFamily: "'Libre Baskerville', serif", fontSize: 15, fontStyle: "italic", lineHeight: 1.7, color: COLORS.foreground }}>
            These rules exist to keep our community safe, respectful, and enjoyable for everyone.
            Every rule includes an explanation of why it matters, because understanding the reason
            behind a rule makes it easier to follow and helps us all take ownership of our shared space.
          </p>
        </div>
        {/* Rules */}
        {rules.map((rule, idx) => (
          <div
            key={rule.id}
            className="rule-card"
            style={{
              marginBottom: 28,
              paddingBottom: 28,
              borderBottom: idx < rules.length - 1 ? `1px solid ${COLORS.border}` : "none",
            }}
          >
            <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
              <span
                style={{
                  fontFamily: "'Oswald', sans-serif",
                  fontSize: 32,
                  fontWeight: 700,
                  color: COLORS.primary,
                  opacity: 0.3,
                  lineHeight: 1,
                  minWidth: 48,
                  textAlign: "right",
                }}
              >
                {String(idx + 1).padStart(2, "0")}
              </span>
              <div style={{ flex: 1 }}>
                <h3
                  style={{
                    fontFamily: "'Oswald', sans-serif",
                    fontSize: 18,
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.03em",
                    marginBottom: 10,
                    color: COLORS.foreground,
                  }}
                >
                  {rule.title}
                </h3>
                <p style={{ fontSize: 14, lineHeight: 1.8, color: COLORS.foreground, marginBottom: rule.consequence ? 14 : 0 }}>
                  {rule.description || rule.neuroAffirming || rule.standard}
                </p>
                {rule.consequence && (
                  <div
                    style={{
                      background: COLORS.primaryFaded,
                      borderRadius: 8,
                      padding: "12px 16px",
                      marginTop: 10,
                    }}
                  >
                    <p style={{ fontSize: 12, fontFamily: "'Oswald', sans-serif", textTransform: "uppercase", letterSpacing: "0.08em", color: COLORS.primary, marginBottom: 4, fontWeight: 600 }}>
                      What Happens If This Rule Is Broken
                    </p>
                    <p style={{ fontSize: 13, lineHeight: 1.6, color: COLORS.muted }}>
                      {rule.consequence}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
        {/* Footer / Estus Branding */}
        <div
          style={{
            marginTop: 40,
            paddingTop: 32,
            borderTop: `2px solid ${COLORS.primary}`,
            textAlign: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginBottom: 12 }}>
            <div
              style={{
                width: 36,
                height: 36,
                background: COLORS.primary,
                borderRadius: 8,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: COLORS.background,
                fontFamily: "'Oswald', sans-serif",
                fontWeight: 700,
                fontSize: 18,
              }}
            >
              E
            </div>
            <div style={{ textAlign: "left" }}>
              <p style={{ fontFamily: "'Oswald', sans-serif", fontSize: 14, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Estus Health
              </p>
              <p style={{ fontSize: 11, color: COLORS.muted }}>
                Digital Citizenship Training
              </p>
            </div>
          </div>
          <p style={{ fontFamily: "'Libre Baskerville', serif", fontSize: 13, fontStyle: "italic", color: COLORS.muted, marginBottom: 8 }}>
            Rules designed with care. Communities built to last.
          </p>
          <p style={{ fontSize: 11, color: COLORS.muted }}>
            www.estushealth.com | Neuroaffirming Occupational Therapy
          </p>
          <p style={{ fontSize: 10, color: COLORS.muted, marginTop: 12, opacity: 0.6 }}>
            Created with Estus Health Digital Citizenship Tools | Language mode: {languageMode === "neuroAffirming" ? "Neuroaffirming" : "Standard"}
          </p>
        </div>
      </div>
    </div>
  );
  return (
    <div style={s.page}>
      <link
        href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Libre+Baskerville:ital@0;1&family=Inter:wght@400;500;600&display=swap"
        rel="stylesheet"
      />
      {/* Header */}
      <header style={s.header}>
        <div style={s.headerLeft}>
          <div style={s.logo}>E</div>
          <div>
            <p style={s.headerTitle}>Estus Health</p>
            <p style={s.headerSub}>Digital Citizenship Rules Builder</p>
          </div>
        </div>
        <nav style={s.nav}>
          <button
            style={s.navBtn(step === "setup")}
            onClick={() => setStep("setup")}
          >
            1. Setup
          </button>
          <button
            style={s.navBtn(step === "build")}
            onClick={() => communityName && communityType && setStep("build")}
          >
            2. Build
          </button>
          <button
            style={s.navBtn(step === "preview")}
            onClick={() => rules.length > 0 && setStep("preview")}
          >
            3. Export
          </button>
        </nav>
      </header>
      {/* Steps */}
      {step === "setup" && <SetupStep />}
      {step === "build" && <BuildStep />}
      {step === "preview" && <PreviewStep />}
    </div>
  );
}
