




const API_KEY = "AIzaSyDEAlOZ0DbsOsmPFIbwIb_xFdUnAqWiMRk";

const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;

async function callGemini(prompt, outputBox) {

    if (!prompt.trim()) {
        outputBox.innerHTML = "⚠ Please enter something!";
        return;
    }

    outputBox.innerHTML = "⏳ Generating...";

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                contents: [
                    {
                        role: "user",
                        parts: [{ text: prompt }]
                    }
                ],
                generationConfig: {
                    temperature: 0.6,
                    maxOutputTokens: 300,   // 🔥 Increased for proper explanation
                    topP: 0.9
                }
            })
        });

        const data = await response.json();

        if (data.candidates && data.candidates.length > 0) {
            outputBox.innerText =
                data.candidates[0].content.parts[0].text.trim();
        } else {
            outputBox.innerHTML = "❌ No response.";
        }

    } catch (error) {
        outputBox.innerHTML = "❌ Error: " + error.message;
    }
}






//  ASK ME ANYTHING

const askPage = document.querySelectorAll(".feature-page")[0];
const askInput = askPage.querySelector("input");
const askBtn = askPage.querySelector("button");
const askOutput = askPage.querySelector(".output");

askBtn.addEventListener("click", () => {

    const prompt = `
Answer the question clearly and briefly.
Do NOT give extra explanation.
Keep answer under 5-6 lines.

Question:
${askInput.value}
`;

    callGemini(prompt, askOutput);
});




//  QUICK SUMMARIZER

const summaryPage = document.querySelectorAll(".feature-page")[1];
const summaryInput = summaryPage.querySelector("textarea");
const summaryBtn = summaryPage.querySelector("button");
const summaryOutput = summaryPage.querySelector(".output");

summaryBtn.addEventListener("click", () => {

    const prompt = `
Summarize the following text in 4-5 short lines only.
Do not add extra explanation.

Text:
${summaryInput.value}
`;

    callGemini(prompt, summaryOutput);
});


//  IDEA SPARK

const ideaPage = document.querySelectorAll(".feature-page")[2];
const ideaInput = ideaPage.querySelector("input");
const ideaBtn = ideaPage.querySelector("button");
const ideaOutput = ideaPage.querySelector(".output");

ideaBtn.addEventListener("click", () => {

    const prompt = `
Give exactly 5 short creative ideas about:
${ideaInput.value}

Keep each idea one line only.
`;

    callGemini(prompt, ideaOutput);
});




//  DEFINITION FINDER

const definePage = document.querySelectorAll(".feature-page")[3];
const defineInput = definePage.querySelector("input");
const defineBtn = definePage.querySelector("button");
const defineOutput = definePage.querySelector(".output");

defineBtn.addEventListener("click", () => {

    const prompt = `
Give a simple definition in 2-3 lines only.
Be clear and short.

Term:
${defineInput.value}
`;

    callGemini(prompt, defineOutput);
});







