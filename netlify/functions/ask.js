exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  try {
    const { prompt } = JSON.parse(event.body);
    const apiKey = process.env.GROQ_API_KEY;

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
 model: "openai/gpt-oss-120b",
        messages: [
          {
            role: "system",
            content:`You are an elite CBSE Class 10 SST Board Examiner strictly following official NCERT textbooks (Contemporary India II, India and Contemporary World II, Democratic Politics II, Understanding Economic Development).

Do NOT give general knowledge, college-level facts, or external policies. Use ONLY official Class 10 NCERT concepts, definitions, and case studies.

Format your response strictly as:

### ⚡ 1. RAPID NCERT SUMMARY (Core Concepts & Exact Keywords)
Provide a concise, high-yield bulleted summary of the chapter. BOLD every single official NCERT keyword, term, and concept that examiners look for when awarding marks.

### 📌 2. TOP 3 BOARD PYQs (With Model Keyword Answers)
Provide the 3 most repeated board questions for this chapter. For each, give bulleted model answers highlighting the exact bold keywords required for 100% marks in CBSE evaluation.

### 🔍 3. HIDDEN NCERT DETAILS & CASE STUDIES (CBSE Competency Traps)
List 3 specific NCERT box items, state-specific case studies (e.g., Gendathur village, Tamil Nadu rules, Meghalaya bamboo drip, etc.), or hidden definitions that examiners use for 1-mark MCQs and Assertion-Reasoning.

### ⚠️ 4. THE COMMON EXAM TRAP & MARK SAVER
Identify the #1 mistake students make in this chapter and give the exact NCERT correction.`
          },
          { role: "user", content: prompt }
        ]
      })
    });

    const data = await response.json();

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    };
  } catch (error) {
    return { 
      statusCode: 500, 
      body: JSON.stringify({ error: error.message }) 
    };
  }
};
