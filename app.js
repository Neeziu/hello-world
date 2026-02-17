/* ============================================================
   AI Marketing Doc Generator — app.js
   Client-side app: file uploads, PDF extraction, OpenAI calls,
   multi-step document generation, download/copy/preview.
   ============================================================ */

(function () {
  "use strict";

  /* ---------- pdf.js worker ---------- */
  if (window.pdfjsLib) {
    pdfjsLib.GlobalWorkerOptions.workerSrc =
      "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
  }

  /* ==============================
     STATE
     ============================== */
  const state = {
    currentStep: 1,
    apiKey: "",
    model: "gpt-4o",
    productDesc: "",
    files: {
      salespage: [],
      researchDocs: [],
      avatarTemplate: [],
      offerTemplate: [],
      extra: [],
    },
    extractedTexts: {
      salespage: "",
      researchDocs: "",
      avatarTemplate: "",
      offerTemplate: "",
      extra: "",
    },
    docs: {
      research: "",
      avatar: "",
      offer: "",
      beliefs: "",
    },
    conversations: {
      research: [],
      avatar: [],
      beliefs: [],
    },
  };

  /* ==============================
     E5 METHOD TRANSCRIPT (built-in)
     ============================== */
  const E5_TRANSCRIPT = `there is a fundamental difference in the copywriting approach that is taught and used at Agora that I fell in love with that really became kind of the Genesis or the foundation of the E5 method and the copyrighting method that is most often taught in the internet marketing World there is a fundamental difference and that fundamental difference really impedes the progress of most of the copywriters or most of the people that try to learn copywriting from the IM approach you see the the the the internet marketing approach and the way that copy has you know was was kind of always taught was really based on the foundation of magnificent word choice right it was all about the words that you used it was all about the phrases that you used right the incredible steroid like traffic generation system that brings a tsunami of buyers right it was all about the words it was the the the the this idea that right if I use these extremely exciting compelling right almost hyperbolic words that that makes for good copy this is why that back in the day right back in the day right the almost every single copywriting training what did it it it it came with what what what did they include they almost always included like a power word list you know these are power words astonishing let me see how often I can sprinkle in astonishing throughout the the copy right like magnet you know all these like all these power words and so right everybody became trained on Words it's the words that's why like when when Kyle was showing and I'm going to I'm going to get to the point in just a little bit bear with me when Kyle was going through his um his swipes and examples right and I was paying attention to the room I could see people like agonizing over almost becoming overwhelmed with the copy let me look at the copy what did he say there what's the word there did he did he is there like a a power word being used in there right and and I said to you guys that it's not the the words that I want you to to pay attention to it's not the words the exact word choice that I want you to model and swipe it's not the one phrase in the third sentence of the fourth paragraph that I want you to swipe it's the structure you see because I said that there's a fundamental difference in the copy approach that agore uses compared to the IM am world in the IM am world it's all about the magnificence of the words that you use but in the Agora world it's all about the magnificence of the argument it's all about the magnificence of the argument I wrote down to share with you right that ultimately and this is why I say this is a fundamental difference it's a fundamental difference in the way that I think about crafting campaigns the way I write the words that I use the structure of the sentences much of which I'm going to I'm going to just show you some some little things today right what I think about is it's about a compelling argument not compelling words meaning I'm not trying to convince people that this is great because I use the word magnificent amazing fantastic steroid like it's not it's not compelling because of solely the words that I use right it's compelling first and foremost because I'm presenting an argument that you can't dispute that logically emotionally right it's I'm showing it to you where like at the end you you are led to one conclusion and only one conclusion and this is it's an important point for you to get because one of the things that I see often when I see critique today I I the only critiques that I do are from top one members so when I used to do critiques from E5 clients and now we've got phenomenal you know folks like Paul and Michael and the team to to do that right and so but when I when I used to go through critiques and even sometimes rarely but sometimes now one of the biggest kind of mistakes or one of the biggest kind of issues that I see is right is there is no structure there is no structure there is no argument being presented it's kind of it's all over the place it's kind of like they're saying a lot and saying nothing at the same time like right like I'll read this and I'll where are you going where are you leading them like right ultimately I always say I you heard me say this so many times but it it's it I can never say it enough that every marketing campaign is about taking the prospect on a journey it's about leading them somewhere where am I leading them I'm leading them to a belief that I need them to have before I introduce my offer a belief right that ultimately pre-cells them on the offer before I even talk about it and so I know you've heard me say so many times right that that belief that destination where I'm leading them where I'm leading them becomes my North Star everything that I do and say and show and present is leading them one step at a time to that belief when you don't have that structure when you think that it's merely the magnificence of your words and that's it well you never know if you're on track or off track you never know if you're leading them down the path and you never know if you've said enough or you haven't you can always say more magnificent words see that's there there's a fundamental difference difference am I saying that word choice isn't important of course not I'm not saying that I'm saying that word choice power words with no Foundation underneath is just a bunch of power words if you're not leading them somewhere for me it's very simple and straightforward right I'm always it's it's always at the end of the day in some shape or form right about I'm introducing them to a unique mechanism a new different and Superior way to get the result that they want there's always in some form or fashion a unique mechanism right I want all roads lead to me I don't want to talk about a commodity I in other words a solution that is available anywhere else or everywhere else I want to talk about a proprietary solution something that they can only get from me I don't want to be pitching them educating them right on just a generic solution that they could get anywhere because then I'm just an educator and I'm inspiring them to buy something that they could buy elsewhere I'm always introducing a proprietary solution that solution is falls under the heading of a unique mechanism and then everything that I'm doing and saying and showing through education through informing is to show them what makes it different and most importantly what makes it better I I'm just and I'm just trying to present that airtight Rock Solid emotional and logical argument in other words at the foundation I want to make sure that this is a rock solid argument I love when John when John got up here and I'm going to talk about it in a in a second you know the syllogism and he was talking about argumentation I almost started crying with joy inside right and I was almost tempted to put to talk about syllogisms in this presentation and I didn't and now I'm kicking myself cuz he did darn it but I but the the the point that I'm really trying to make is like you know most most folks they're making their word choice the priority the focus the AIM you know it's like stop writing copy and start crafting arguments stop writing copy stop with the copy stop it stop sitting down and putting on your your your your copy cap and thinking like what's you know the astonishing okay what's the next word that's going to power word that I can use magnificent what's the next one steroid like amazing all this kind of craziness and start with putting together Rock Solid airtight logical and emotional arguments prove to the freaking people that you've got something different and Superior you want to go back later on through the editing process and layer in better verbs more powerful verbs cool right so I'm not saying that words don't matter I'm saying that words matter when layered on a foundation of a rock solid argument a rock solid argument be argument creators not copy creators not copywriters craft arguments first and Foremost`;

  /* ==============================
     DOM HELPERS
     ============================== */
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  function show(el) {
    if (typeof el === "string") el = $(el);
    if (el) el.hidden = false;
  }
  function hide(el) {
    if (typeof el === "string") el = $(el);
    if (el) el.hidden = true;
  }

  /* ==============================
     TOAST NOTIFICATIONS
     ============================== */
  function toast(msg, type = "info") {
    const container = $("#toast-container");
    const el = document.createElement("div");
    el.className = `toast ${type}`;
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.3s";
      setTimeout(() => el.remove(), 300);
    }, 4000);
  }

  /* ==============================
     STEP NAVIGATION
     ============================== */
  function goToStep(n) {
    state.currentStep = n;
    $$(".step-panel").forEach((p) => p.classList.remove("active"));
    const panel = $(`#panel-${n}`);
    if (panel) panel.classList.add("active");

    $$(".step-indicator .step").forEach((s) => {
      const sn = parseInt(s.dataset.step, 10);
      s.classList.remove("active", "completed");
      if (sn === n) s.classList.add("active");
      else if (sn < n) s.classList.add("completed");
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ==============================
     FILE UPLOAD HANDLING
     ============================== */
  function formatSize(bytes) {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / 1048576).toFixed(1) + " MB";
  }

  function renderFileList(listEl, files, stateKey) {
    listEl.innerHTML = "";
    files.forEach((f, i) => {
      const item = document.createElement("div");
      item.className = "file-item";
      item.innerHTML = `
        <span class="file-item-name">${f.name} <span class="file-item-size">(${formatSize(f.size)})</span></span>
        <button class="file-item-remove" data-index="${i}">&times;</button>
      `;
      item.querySelector(".file-item-remove").addEventListener("click", () => {
        state.files[stateKey].splice(i, 1);
        renderFileList(listEl, state.files[stateKey], stateKey);
      });
      listEl.appendChild(item);
    });
  }

  function setupUploadZone(zoneId, listId, stateKey) {
    const zone = $(`#${zoneId}`);
    const listEl = $(`#${listId}`);
    const input = zone.querySelector("input[type=file]");

    zone.addEventListener("click", () => input.click());

    zone.addEventListener("dragover", (e) => {
      e.preventDefault();
      zone.classList.add("dragover");
    });
    zone.addEventListener("dragleave", () =>
      zone.classList.remove("dragover")
    );
    zone.addEventListener("drop", (e) => {
      e.preventDefault();
      zone.classList.remove("dragover");
      addFiles(e.dataTransfer.files, stateKey, listEl);
    });

    input.addEventListener("change", () => {
      addFiles(input.files, stateKey, listEl);
      input.value = "";
    });
  }

  function addFiles(fileList, stateKey, listEl) {
    for (const f of fileList) {
      state.files[stateKey].push(f);
    }
    renderFileList(listEl, state.files[stateKey], stateKey);
  }

  /* ==============================
     PDF / FILE TEXT EXTRACTION
     ============================== */
  async function extractTextFromFile(file) {
    if (file.name.toLowerCase().endsWith(".pdf")) {
      return extractPdfText(file);
    }
    if (
      file.name.toLowerCase().endsWith(".txt") ||
      file.type.startsWith("text/")
    ) {
      return file.text();
    }
    if (file.type.startsWith("image/")) {
      return `[Image file: ${file.name} — image content cannot be extracted as text. The AI will be informed an image was provided.]`;
    }
    return `[File: ${file.name} — unsupported format for text extraction]`;
  }

  async function extractPdfText(file) {
    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      const pages = [];
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();
        const text = content.items.map((item) => item.str).join(" ");
        pages.push(text);
      }
      return pages.join("\n\n");
    } catch (err) {
      console.error("PDF extraction error:", err);
      return `[Error extracting PDF "${file.name}": ${err.message}]`;
    }
  }

  async function extractAllFiles(stateKey) {
    const files = state.files[stateKey];
    if (!files.length) return "";
    const texts = await Promise.all(files.map(extractTextFromFile));
    return texts.join("\n\n---\n\n");
  }

  /* ==============================
     OPENAI API
     ============================== */
  async function callOpenAI(messages, onChunk) {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${state.apiKey}`,
      },
      body: JSON.stringify({
        model: state.model,
        messages: messages,
        stream: true,
        max_tokens: 4096,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const errBody = await response.text();
      throw new Error(
        `API error ${response.status}: ${errBody.slice(0, 300)}`
      );
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let fullText = "";
    let buffer = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop();

      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed || !trimmed.startsWith("data: ")) continue;
        const data = trimmed.slice(6);
        if (data === "[DONE]") break;
        try {
          const parsed = JSON.parse(data);
          const delta = parsed.choices?.[0]?.delta?.content;
          if (delta) {
            fullText += delta;
            if (onChunk) onChunk(fullText);
          }
        } catch (_) {
          /* skip malformed chunks */
        }
      }
    }

    return fullText;
  }

  /* ==============================
     GENERATION-STEP UI HELPERS
     ============================== */
  function setGenStepStatus(id, status) {
    const el = $(`#${id} .gen-step-icon`);
    if (!el) return;
    el.className = "gen-step-icon " + status;
    if (status === "running") el.innerHTML = "&#9881;";
    else if (status === "done") el.innerHTML = "&#10003;";
    else if (status === "error") el.innerHTML = "&#10007;";
    else el.innerHTML = "&#9711;";
  }

  function setGenStepOutput(id, text) {
    const el = $(`#${id} .gen-step-output`);
    if (!el) return;
    el.textContent = text.length > 600 ? text.slice(0, 600) + "..." : text;
    el.classList.add("visible");
  }

  /* ==============================
     DOCUMENT GENERATION — RESEARCH
     ============================== */
  async function generateResearch() {
    const btn = $("#btn-gen-research");
    btn.disabled = true;
    btn.innerHTML = '<span class="spinner"></span> Generowanie...';

    try {
      // Extract file texts
      state.extractedTexts.salespage = await extractAllFiles("salespage");
      state.extractedTexts.researchDocs = await extractAllFiles("researchDocs");
      state.extractedTexts.extra = await extractAllFiles("extra");

      const conversation = [];

      // ---- PROMPT 1: Analyze sales page ----
      setGenStepStatus("gen-research-1", "running");
      const salesPageContent = state.extractedTexts.salespage || "[No sales page provided]";
      const extraContent = state.extractedTexts.extra
        ? `\n\nAdditional context documents:\n${state.extractedTexts.extra}`
        : "";

      conversation.push({
        role: "system",
        content: `You are an expert copywriter specializing in writing highly persuasive direct response style copy for ecommerce brands. You write in English. Be thorough and detailed in your analysis.`,
      });
      conversation.push({
        role: "user",
        content: `You are my expert copywriter and you specialize in writing highly persuasive direct response style copy for my ecommerce brand that sells ${state.productDesc}. I'm going to send you the content of my current sales page, and I want you to analyze it and please let me know your thoughts.\n\nHere is the content of my sales page:\n\n${salesPageContent}${extraContent}`,
      });

      const resp1 = await callOpenAI([...conversation], (text) =>
        setGenStepOutput("gen-research-1", text)
      );
      conversation.push({ role: "assistant", content: resp1 });
      setGenStepStatus("gen-research-1", "done");

      // ---- PROMPT 2: Analyze research methodology docs ----
      setGenStepStatus("gen-research-2", "running");
      const researchDocsContent =
        state.extractedTexts.researchDocs ||
        "[No specific research methodology documents were provided. Use your built-in knowledge of deep research methodology for persuasive copywriting, including understanding customer desires, fears, frustrations, objections, and awareness levels.]";

      conversation.push({
        role: "user",
        content: `Great work! I'm going to send you documents that teach how to do deep research for your product in order to effectively write highly persuasive copy. Please analyze them and let me know your thoughts:\n\n${researchDocsContent}`,
      });

      const resp2 = await callOpenAI([...conversation], (text) =>
        setGenStepOutput("gen-research-2", text)
      );
      conversation.push({ role: "assistant", content: resp2 });
      setGenStepStatus("gen-research-2", "done");

      // ---- PROMPT 3: Create deep research prompt ----
      setGenStepStatus("gen-research-3", "running");
      conversation.push({
        role: "user",
        content: `Great, now that you properly understand how to conduct research, I want you to actually conduct this deep research for the product: ${state.productDesc}.\n\nPlease compile all of the research found into a comprehensive document. It should be a minimum of 6 pages worth of research. Cover:\n\n1. Target market demographics and psychographics\n2. Customer desires, dreams, and aspirations\n3. Customer fears, frustrations, and pain points\n4. Current solutions they've tried and why they failed\n5. Objections and skepticism they may have\n6. Awareness level analysis\n7. Competitive landscape\n8. Unique angles and hooks\n9. Emotional triggers and buying motivators\n10. Language patterns and phrases the target audience uses\n\nPlease be as thorough and specific as possible. This research will form the foundation of all our marketing materials.`,
      });

      const resp3 = await callOpenAI([...conversation], (text) =>
        setGenStepOutput("gen-research-3", text)
      );
      conversation.push({ role: "assistant", content: resp3 });
      setGenStepStatus("gen-research-3", "done");

      state.docs.research = resp3;
      state.conversations.research = conversation;

      // Show preview
      const preview = $("#preview-research");
      preview.querySelector(".preview-content").textContent = resp3;
      show(preview);
      show("#btn-next-3");
      toast("ResearchDOC wygenerowany!", "success");
    } catch (err) {
      console.error(err);
      const failedStep = document.querySelector(
        '.gen-step-icon.running'
      );
      if (failedStep) {
        const stepEl = failedStep.closest('.gen-step');
        if (stepEl) {
          setGenStepStatus(stepEl.id, "error");
          setGenStepOutput(stepEl.id, `Error: ${err.message}`);
        }
      }
      toast("Blad: " + err.message, "error");
    } finally {
      btn.disabled = false;
      btn.textContent = "Generuj Research Document";
    }
  }

  /* ==============================
     DOCUMENT GENERATION — AVATAR & OFFER BRIEF
     ============================== */
  async function generateAvatarAndOffer() {
    const btn = $("#btn-gen-avatar");
    btn.disabled = true;
    btn.innerHTML = '<span class="spinner"></span> Generowanie...';

    try {
      state.extractedTexts.avatarTemplate =
        await extractAllFiles("avatarTemplate");
      state.extractedTexts.offerTemplate =
        await extractAllFiles("offerTemplate");

      // Build on the research conversation context
      const conversation = [...state.conversations.research];

      // ---- PROMPT 1: Fill Avatar Sheet ----
      setGenStepStatus("gen-avatar-1", "running");
      const avatarTemplateContent =
        state.extractedTexts.avatarTemplate ||
        `CUSTOMER AVATAR SHEET TEMPLATE:

1. DEMOGRAPHICS
- Age:
- Gender:
- Marital Status:
- Children:
- Location:
- Occupation:
- Income Level:
- Education:

2. PSYCHOGRAPHICS
- Values:
- Interests/Hobbies:
- Lifestyle:
- Personality traits:

3. GOALS & DESIRES
- Primary goal:
- Secondary goals:
- Dreams/Aspirations:
- What does success look like to them?

4. PAIN POINTS & CHALLENGES
- #1 Frustration:
- #2 Frustration:
- #3 Frustration:
- What keeps them up at night?
- What have they tried that failed?

5. OBJECTIONS & FEARS
- Top objection to buying:
- Secondary objections:
- Biggest fear about the product/solution:
- Trust barriers:

6. INFORMATION SOURCES
- Books they read:
- Influencers they follow:
- Websites they visit:
- Social media platforms:
- Podcasts/YouTube channels:

7. BUYING BEHAVIOR
- How do they make purchasing decisions?
- What triggers a purchase?
- Price sensitivity:
- Preferred shopping channels:

8. BRAND RELATIONSHIP
- Current awareness of our brand:
- Awareness level (Unaware / Problem Aware / Solution Aware / Product Aware / Most Aware):
- What would make them choose us over competitors?`;

      conversation.push({
        role: "user",
        content: `Amazing work! Now that you have properly completed the research portion, I want you to please complete this Avatar sheet template. Fill it out thoroughly based on all the research we've done:\n\n${avatarTemplateContent}`,
      });

      const avatarResp = await callOpenAI([...conversation], (text) =>
        setGenStepOutput("gen-avatar-1", text)
      );
      conversation.push({ role: "assistant", content: avatarResp });
      setGenStepStatus("gen-avatar-1", "done");
      state.docs.avatar = avatarResp;

      // Show avatar preview
      const previewAvatar = $("#preview-avatar");
      previewAvatar.querySelector(".preview-content").textContent = avatarResp;
      show(previewAvatar);

      // ---- PROMPT 2: Fill Offer Brief ----
      setGenStepStatus("gen-avatar-2", "running");
      const offerTemplateContent =
        state.extractedTexts.offerTemplate ||
        `OFFER BRIEF DOCUMENT TEMPLATE:

1. PRODUCT/OFFER NAME:

2. PRODUCT DESCRIPTION:
- What is it?
- What does it do?
- How does it work?

3. TARGET CUSTOMER:
- Who is this for?
- Who is this NOT for?

4. THE PROBLEM:
- What problem does this solve?
- How is this problem currently being addressed?
- Why do current solutions fail?

5. THE UNIQUE MECHANISM:
- What makes this solution different?
- What is the proprietary method/ingredient/system?
- Why is it superior to alternatives?

6. KEY BENEFITS:
- Benefit #1:
- Benefit #2:
- Benefit #3:
- Benefit #4:
- Benefit #5:

7. FEATURES → BENEFITS:
- Feature 1 → Benefit:
- Feature 2 → Benefit:
- Feature 3 → Benefit:

8. PROOF & CREDIBILITY:
- Testimonials/Reviews:
- Scientific backing:
- Expert endorsements:
- Results/Statistics:

9. THE OFFER:
- What's included?
- Pricing:
- Bonuses:
- Guarantee:

10. OBJECTION HANDLING:
- Objection 1 → Response:
- Objection 2 → Response:
- Objection 3 → Response:

11. CALL TO ACTION:
- Primary CTA:
- Urgency/Scarcity elements:

12. BRAND VOICE & TONE:
- How should the copy feel?
- Key phrases to use:
- Phrases to avoid:`;

      conversation.push({
        role: "user",
        content: `Great work! Now that you've finished that, I want you to complete this offer brief document template for this product. Fill it out thoroughly:\n\n${offerTemplateContent}`,
      });

      const offerResp = await callOpenAI([...conversation], (text) =>
        setGenStepOutput("gen-avatar-2", text)
      );
      conversation.push({ role: "assistant", content: offerResp });
      setGenStepStatus("gen-avatar-2", "done");
      state.docs.offer = offerResp;
      state.conversations.avatar = conversation;

      // Show offer preview
      const previewOffer = $("#preview-offer");
      previewOffer.querySelector(".preview-content").textContent = offerResp;
      show(previewOffer);
      show("#btn-next-4");
      toast("Avatar Sheet i Offer Brief wygenerowane!", "success");
    } catch (err) {
      console.error(err);
      const failedStep = document.querySelector('.gen-step-icon.running');
      if (failedStep) {
        const stepEl = failedStep.closest('.gen-step');
        if (stepEl) {
          setGenStepStatus(stepEl.id, "error");
          setGenStepOutput(stepEl.id, `Error: ${err.message}`);
        }
      }
      toast("Blad: " + err.message, "error");
    } finally {
      btn.disabled = false;
      btn.textContent = "Generuj Avatar & Offer Brief";
    }
  }

  /* ==============================
     DOCUMENT GENERATION — NECESSARY BELIEFS
     ============================== */
  async function generateBeliefs() {
    const btn = $("#btn-gen-beliefs");
    btn.disabled = true;
    btn.innerHTML = '<span class="spinner"></span> Generowanie...';

    try {
      const conversation = [...state.conversations.avatar];

      // ---- PROMPT 1: Analyze E5 transcript ----
      setGenStepStatus("gen-beliefs-1", "running");
      conversation.push({
        role: "user",
        content: `Great work! Now, please analyze this transcript and let me know your thoughts. Please analyze this full video transcript and let me know your thoughts:\n\n${E5_TRANSCRIPT}`,
      });

      const beliefsResp1 = await callOpenAI([...conversation], (text) =>
        setGenStepOutput("gen-beliefs-1", text)
      );
      conversation.push({ role: "assistant", content: beliefsResp1 });
      setGenStepStatus("gen-beliefs-1", "done");

      // ---- PROMPT 2: Write necessary beliefs ----
      setGenStepStatus("gen-beliefs-2", "running");
      conversation.push({
        role: "user",
        content: `Great work! Now that you understand that marketing at its core is simply about changing the existing beliefs of a customer into beliefs that align with them empowering them to purchase our product, I want you to please analyze the following documents about my prospect and write out the few absolutely necessary beliefs that a prospect must have before purchasing my product. It should be no more than 6 beliefs. I also want you to structure these as "I believe that…" statements. Go ahead.

Here are the reference documents:

--- AVATAR SHEET ---
${state.docs.avatar}

--- OFFER BRIEF ---
${state.docs.offer}

--- RESEARCH DOCUMENT ---
${state.docs.research}`,
      });

      const beliefsResp2 = await callOpenAI([...conversation], (text) =>
        setGenStepOutput("gen-beliefs-2", text)
      );
      conversation.push({ role: "assistant", content: beliefsResp2 });
      setGenStepStatus("gen-beliefs-2", "done");
      state.docs.beliefs = beliefsResp2;
      state.conversations.beliefs = conversation;

      // Show preview
      const preview = $("#preview-beliefs");
      preview.querySelector(".preview-content").textContent = beliefsResp2;
      show(preview);
      show("#btn-next-5");
      toast("Necessary Beliefs wygenerowane!", "success");
    } catch (err) {
      console.error(err);
      const failedStep = document.querySelector('.gen-step-icon.running');
      if (failedStep) {
        const stepEl = failedStep.closest('.gen-step');
        if (stepEl) {
          setGenStepStatus(stepEl.id, "error");
          setGenStepOutput(stepEl.id, `Error: ${err.message}`);
        }
      }
      toast("Blad: " + err.message, "error");
    } finally {
      btn.disabled = false;
      btn.textContent = "Generuj Necessary Beliefs";
    }
  }

  /* ==============================
     DOWNLOAD / COPY / PREVIEW
     ============================== */
  function downloadText(filename, content) {
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function copyToClipboard(text) {
    navigator.clipboard
      .writeText(text)
      .then(() => toast("Skopiowano do schowka!", "success"))
      .catch(() => toast("Nie udalo sie skopiowac", "error"));
  }

  function downloadAllAsZip() {
    // Simple approach: download each file individually since no zip library
    const docs = [
      { name: "ResearchDOC.txt", content: state.docs.research },
      { name: "AvatarDOC.txt", content: state.docs.avatar },
      { name: "OfferBrief.txt", content: state.docs.offer },
      { name: "NecessaryBeliefs.txt", content: state.docs.beliefs },
    ];

    docs.forEach((doc, i) => {
      if (doc.content) {
        setTimeout(() => downloadText(doc.name, doc.content), i * 500);
      }
    });
    toast("Pobieranie dokumentow...", "info");
  }

  const DOC_NAMES = {
    research: "ResearchDOC.txt",
    avatar: "AvatarDOC.txt",
    offer: "OfferBrief.txt",
    beliefs: "NecessaryBeliefs.txt",
  };

  const DOC_TITLES = {
    research: "ResearchDOC",
    avatar: "AvatarDOC",
    offer: "Offer Brief",
    beliefs: "Necessary Beliefs",
  };

  /* ==============================
     VALIDATION
     ============================== */
  function validateStep1() {
    if (!state.apiKey || state.apiKey.length < 10) {
      toast("Podaj poprawny klucz API OpenAI.", "error");
      return false;
    }
    if (!state.productDesc.trim()) {
      toast("Podaj opis produktu i grupy docelowej.", "error");
      return false;
    }
    if (!state.files.salespage.length) {
      toast(
        "Dolacz plik strony sprzedazowej (Sales Page).",
        "error"
      );
      return false;
    }
    return true;
  }

  /* ==============================
     RESULTS PAGE SETUP
     ============================== */
  function setupResultsPage() {
    ["research", "avatar", "offer", "beliefs"].forEach((key) => {
      const card = $(`#result-${key}`);
      if (!state.docs[key]) {
        card.classList.add("disabled");
      } else {
        card.classList.remove("disabled");
      }
    });
  }

  /* ==============================
     EVENT LISTENERS
     ============================== */
  function init() {
    // Upload zones
    setupUploadZone("upload-salespage", "files-salespage", "salespage");
    setupUploadZone("upload-research-docs", "files-research-docs", "researchDocs");
    setupUploadZone("upload-avatar-template", "files-avatar-template", "avatarTemplate");
    setupUploadZone("upload-offer-template", "files-offer-template", "offerTemplate");
    setupUploadZone("upload-extra", "files-extra", "extra");

    // Step 1 → 2
    $("#btn-start").addEventListener("click", () => {
      state.apiKey = $("#api-key").value.trim();
      state.model = $("#model-select").value;
      state.productDesc = $("#product-desc").value.trim();
      if (validateStep1()) {
        goToStep(2);
      }
    });

    // Step 2: Generate Research
    $("#btn-gen-research").addEventListener("click", generateResearch);
    $("#btn-next-3").addEventListener("click", () => goToStep(3));
    $("#btn-back-2").addEventListener("click", () => goToStep(1));

    // Step 3: Generate Avatar & Offer
    $("#btn-gen-avatar").addEventListener("click", generateAvatarAndOffer);
    $("#btn-next-4").addEventListener("click", () => goToStep(4));
    $("#btn-back-3").addEventListener("click", () => goToStep(2));

    // Step 4: Generate Beliefs
    $("#btn-gen-beliefs").addEventListener("click", generateBeliefs);
    $("#btn-next-5").addEventListener("click", () => {
      setupResultsPage();
      goToStep(5);
    });
    $("#btn-back-4").addEventListener("click", () => goToStep(3));

    // Step 5: Results
    $("#btn-back-5").addEventListener("click", () => goToStep(4));
    $("#btn-download-all").addEventListener("click", downloadAllAsZip);
    $("#btn-restart").addEventListener("click", () => {
      if (confirm("Na pewno chcesz zaczac od nowa? Wszystkie wygenerowane dokumenty zostana utracone.")) {
        location.reload();
      }
    });

    // Result card action buttons
    $$(".result-card-actions .btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const action = btn.dataset.action;
        const docKey = btn.dataset.doc;
        const content = state.docs[docKey];
        if (!content) {
          toast("Ten dokument nie zostal jeszcze wygenerowany.", "error");
          return;
        }
        if (action === "download") {
          downloadText(DOC_NAMES[docKey], content);
        } else if (action === "copy") {
          copyToClipboard(content);
        } else if (action === "preview") {
          $("#modal-title").textContent = DOC_TITLES[docKey];
          $("#modal-body").textContent = content;
          show("#doc-modal");
        }
      });
    });

    // Modal close
    $("#modal-close").addEventListener("click", () => hide("#doc-modal"));
    $("#doc-modal").addEventListener("click", (e) => {
      if (e.target === $("#doc-modal")) hide("#doc-modal");
    });

    // Keyboard: Escape closes modal
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !$("#doc-modal").hidden) {
        hide("#doc-modal");
      }
    });
  }

  /* ==============================
     BOOT
     ============================== */
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
