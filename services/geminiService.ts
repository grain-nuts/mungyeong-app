import { GoogleGenAI } from "@google/genai";
import { WeeklyRegistration, TimeSlot } from "../types";
import { USERS } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateDailyBriefing = async (
  date: string,
  registrations: WeeklyRegistration
) => {
  const dailyData = registrations[date] || {};
  
  // Construct a textual representation of the data
  let promptData = `Date: ${date}\n`;
  
  [TimeSlot.MORNING, TimeSlot.LUNCH, TimeSlot.DINNER].forEach(slot => {
    const attendees = USERS.filter(user => dailyData[user.name]?.[slot]).map(u => u.name);
    promptData += `${slot}: ${attendees.length > 0 ? attendees.join(', ') : 'No one'}\n`;
  });

  const prompt = `
    Based on the following meal attendance list, provide a friendly and concise briefing in Korean.
    1. Summarize the attendance count for each meal.
    2. Suggest a quick, fun menu idea based on the number of people and the vibe (e.g., if many people, a party dish; if one person, a simple meal).
    
    Data:
    ${promptData}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "AI 브리핑을 불러오는 중 오류가 발생했습니다.";
  }
};
