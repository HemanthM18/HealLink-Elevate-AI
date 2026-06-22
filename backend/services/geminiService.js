const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY
);

const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash"
});

const analyzeSymptoms = async (symptoms) => {
  const prompt = `
Analyze these symptoms:

${symptoms}

Return ONLY valid JSON.

{
  "possibleConditions": [],
  "severity": "",
  "homeRemedies": [],
  "recommendedSpecialist": "",
  "disclaimer": ""
}
`;

  try {
    let result;

    for (let i = 0; i < 3; i++) {
      try {
        result = await model.generateContent(prompt);
        break;
      } catch (error) {
        console.log(`Gemini Retry ${i + 1}`);

        if (i === 2) throw error;

        await new Promise((resolve) =>
          setTimeout(resolve, 2000)
        );
      }
    }

    return result.response.text();
  } catch (error) {
    console.log("Gemini Error:", error.message);

    return JSON.stringify(
      {
        possibleConditions: [
          "Common Cold",
          "Seasonal Flu"
        ],
        severity: "Medium",
        homeRemedies: [
          "Drink plenty of water",
          "Take adequate rest",
          "Use steam inhalation",
          "Eat nutritious food"
        ],
        recommendedSpecialist:
          "General Physician",
        disclaimer:
          "This is not a medical diagnosis. Please consult a healthcare professional for proper evaluation."
      },
      null,
      2
    );
  }
};

module.exports = analyzeSymptoms;