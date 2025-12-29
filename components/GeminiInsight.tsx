import React, { useState } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';
import { generateDailyBriefing } from '../services/geminiService';
import { WeeklyRegistration } from '../types';

interface GeminiInsightProps {
  date: string;
  registrations: WeeklyRegistration;
}

const GeminiInsight: React.FC<GeminiInsightProps> = ({ date, registrations }) => {
  const [insight, setInsight] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    const result = await generateDailyBriefing(date, registrations);
    setInsight(result || "분석 결과를 가져올 수 없습니다.");
    setLoading(false);
  };

  return (
    <div className="mt-8 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-5 border border-indigo-100 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <h3 className="flex items-center text-indigo-800 font-bold">
          <Sparkles className="w-5 h-5 mr-2 text-indigo-500" />
          AI 일일 브리핑
        </h3>
        {!insight && (
          <button
            onClick={handleGenerate}
            disabled={loading}
            className="text-xs bg-indigo-600 text-white px-3 py-1.5 rounded-full font-medium hover:bg-indigo-700 disabled:opacity-50 transition-colors flex items-center"
          >
            {loading && <Loader2 className="w-3 h-3 mr-1 animate-spin" />}
            분석하기
          </button>
        )}
      </div>

      {loading && !insight && (
        <div className="py-4 text-center text-indigo-400 text-sm animate-pulse">
          Gemini가 식단과 인원을 분석 중입니다...
        </div>
      )}

      {insight && (
        <div className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap bg-white/60 p-3 rounded-xl">
          {insight}
          <div className="mt-3 text-right">
             <button onClick={() => setInsight(null)} className="text-xs text-gray-400 hover:text-indigo-500 underline">
               다시 분석하기
             </button>
          </div>
        </div>
      )}
      
      {!insight && !loading && (
        <p className="text-xs text-indigo-400">
          오늘의 신청 현황을 분석하고 메뉴 추천을 받아보세요.
        </p>
      )}
    </div>
  );
};

export default GeminiInsight;
