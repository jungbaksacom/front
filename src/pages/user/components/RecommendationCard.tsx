import { Sparkles, Check, X } from 'lucide-react';
import type { AITwinRecommendation } from '../data/userAITwinData';

interface RecommendationCardProps {
    recommendation: AITwinRecommendation;
    onAccept: (recommendation: AITwinRecommendation) => void;
    onReject: (recommendation: AITwinRecommendation) => void;
}

export const RecommendationCard: React.FC<RecommendationCardProps> = ({
    recommendation,
    onAccept,
    onReject
}) => {
    const getBasedOnLabel = (basedOn: string) => {
        switch (basedOn) {
            case 'profile':
                return '프로필 분석';
            case 'projects':
                return '프로젝트 분석';
            case 'both':
                return '프로필 & 프로젝트 분석';
            default:
                return '';
        }
    };

    return (
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border border-purple-200 p-6 hover:shadow-lg transition-all duration-200">
            <div className="flex items-start gap-3 mb-4">
                <div className="p-2 bg-purple-100 rounded-lg">
                    <Sparkles className="text-purple-600" size={20} />
                </div>
                <div className="flex-1">
                    <h3 className="text-lg font-bold text-slate-900 mb-1">
                        {recommendation.role}
                    </h3>
                    <p className="text-sm text-purple-700 font-medium">
                        {getBasedOnLabel(recommendation.basedOn)}
                    </p>
                </div>
            </div>

            <div className="mb-4">
                <p className="text-sm text-slate-700 mb-2">
                    <span className="font-semibold">추천 이유:</span> {recommendation.reason}
                </p>
                <p className="text-sm text-slate-600">
                    {recommendation.description}
                </p>
            </div>

            <div className="flex items-center gap-2 pt-4 border-t border-purple-200">
                <button
                    onClick={() => onAccept(recommendation)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium"
                >
                    <Check size={16} />
                    Accept
                </button>
                <button
                    onClick={() => onReject(recommendation)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-white text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors font-medium"
                >
                    <X size={16} />
                    Reject
                </button>
            </div>
        </div>
    );
};
