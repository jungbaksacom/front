import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Bot, Plus, Sparkles, SkipForward } from 'lucide-react';
import { mockUserAITwins, mockRecommendations } from './data/userAITwinData';
import type { AITwin, AITwinRecommendation } from './data/userAITwinData';
import { AITwinCard } from './components/AITwinCard';
import { RecommendationCard } from './components/RecommendationCard';
import { AITwinWizard } from './components/AITwinWizard';

const UserAITwin = () => {
    const { user } = useAuth();

    // State for AI twins
    const [aiTwins, setAiTwins] = useState<AITwin[]>(mockUserAITwins);
    const [recommendations, setRecommendations] = useState<AITwinRecommendation[]>(mockRecommendations);

    // State for UI
    const [showRecommendations, setShowRecommendations] = useState(false);
    const [showWizard, setShowWizard] = useState(false);
    const [editingTwin, setEditingTwin] = useState<AITwin | undefined>(undefined);
    const [hasSeenRecommendations, setHasSeenRecommendations] = useState(false);

    // Check if this is first visit
    useEffect(() => {
        const seen = localStorage.getItem('ai-twin-recommendations-seen');
        if (!seen && recommendations.length > 0) {
            setShowRecommendations(true);
        } else {
            setHasSeenRecommendations(true);
        }
    }, [recommendations.length]);

    const handleAcceptRecommendation = (recommendation: AITwinRecommendation) => {
        // Create new AI twin from recommendation
        const newTwin: AITwin = {
            id: `user-${Date.now()}`,
            name: recommendation.role,
            role: recommendation.role,
            description: recommendation.description,
            prompt: recommendation.suggestedPrompt,
            isDefault: false,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            corporateContext: 'Loaded from Corporate AI Twin settings'
        };

        setAiTwins([...aiTwins, newTwin]);
        setRecommendations(recommendations.filter(r => r.id !== recommendation.id));

        // Show success message
        alert(`"${recommendation.role}" AI 트윈이 생성되었습니다!`);
    };

    const handleRejectRecommendation = (recommendation: AITwinRecommendation) => {
        setRecommendations(recommendations.filter(r => r.id !== recommendation.id));
    };

    const handleSkipRecommendations = () => {
        setShowRecommendations(false);
        setHasSeenRecommendations(true);
        localStorage.setItem('ai-twin-recommendations-seen', 'true');
    };

    const handleAcceptAll = () => {
        const newTwins = recommendations.map(rec => ({
            id: `user-${Date.now()}-${rec.id}`,
            name: rec.role,
            role: rec.role,
            description: rec.description,
            prompt: rec.suggestedPrompt,
            isDefault: false,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            corporateContext: 'Loaded from Corporate AI Twin settings'
        }));

        setAiTwins([...aiTwins, ...newTwins]);
        setRecommendations([]);
        setShowRecommendations(false);
        setHasSeenRecommendations(true);
        localStorage.setItem('ai-twin-recommendations-seen', 'true');

        alert(`${newTwins.length}개의 AI 트윈이 생성되었습니다!`);
    };

    const handleCreateNew = () => {
        setEditingTwin(undefined);
        setShowWizard(true);
    };

    const handleEdit = (twin: AITwin) => {
        setEditingTwin(twin);
        setShowWizard(true);
    };

    const handleDelete = (twin: AITwin) => {
        if (twin.isDefault) {
            alert('기본 AI 트윈은 삭제할 수 없습니다.');
            return;
        }

        if (confirm(`"${twin.name}" AI 트윈을 삭제하시겠습니까?`)) {
            setAiTwins(aiTwins.filter(t => t.id !== twin.id));
            alert('AI 트윈이 삭제되었습니다.');
        }
    };

    const handleSaveTwin = (twinData: Partial<AITwin>) => {
        if (editingTwin) {
            // Update existing twin
            setAiTwins(aiTwins.map(t =>
                t.id === editingTwin.id
                    ? { ...t, ...twinData, updatedAt: new Date().toISOString() }
                    : t
            ));
            alert('AI 트윈이 수정되었습니다.');
        } else {
            // Create new twin
            const newTwin: AITwin = {
                id: `user-${Date.now()}`,
                name: twinData.name!,
                role: twinData.role!,
                description: twinData.description!,
                prompt: twinData.prompt!,
                isDefault: false,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
                corporateContext: 'Loaded from Corporate AI Twin settings'
            };
            setAiTwins([...aiTwins, newTwin]);
            alert('새로운 AI 트윈이 생성되었습니다!');
        }

        setShowWizard(false);
        setEditingTwin(undefined);
    };

    if (!user) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
                <Bot className="w-16 h-16 text-slate-300 mb-4" />
                <h2 className="text-xl font-bold text-slate-900 mb-2">로그인이 필요합니다</h2>
                <p className="text-slate-600 mb-8">AI 트윈을 관리하려면 먼저 로그인해주세요.</p>
                <Link to="/login" className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
                    로그인하러 가기
                </Link>
            </div>
        );
    }

    // Show recommendations on first visit
    if (showRecommendations && !hasSeenRecommendations && recommendations.length > 0) {
        return (
            <div className="container mx-auto px-4 py-8 max-w-5xl">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center p-3 bg-purple-100 rounded-full mb-4">
                        <Sparkles className="text-purple-600" size={32} />
                    </div>
                    <h1 className="text-3xl font-bold text-slate-900 mb-2">
                        Welcome to AI Twin Management! 🤖
                    </h1>
                    <p className="text-lg text-slate-600">
                        귀하의 프로필과 프로젝트를 분석한 결과, 다음 AI 트윈을 추천합니다
                    </p>
                </div>

                <div className="space-y-4 mb-8">
                    {recommendations.map(rec => (
                        <RecommendationCard
                            key={rec.id}
                            recommendation={rec}
                            onAccept={handleAcceptRecommendation}
                            onReject={handleRejectRecommendation}
                        />
                    ))}
                </div>

                <div className="flex items-center justify-center gap-4">
                    <button
                        onClick={handleSkipRecommendations}
                        className="flex items-center gap-2 px-6 py-3 text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors font-medium"
                    >
                        <SkipForward size={18} />
                        Skip for now
                    </button>
                    <button
                        onClick={handleAcceptAll}
                        className="flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium"
                    >
                        <Sparkles size={18} />
                        Accept All
                    </button>
                </div>
            </div>
        );
    }

    // Main AI Twin List View
    return (
        <div className="container mx-auto px-4 py-8 max-w-7xl">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <Bot className="w-6 h-6 text-primary-600" />
                        <h1 className="text-2xl font-bold text-slate-900">사용자 AI 트윈 관리</h1>
                    </div>
                    <p className="text-slate-600">
                        나만의 AI 어시스턴트를 생성하고 관리하세요
                    </p>
                </div>
                <button
                    onClick={handleCreateNew}
                    className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium shadow-sm hover:shadow-md"
                >
                    <Plus size={18} />
                    Create New
                </button>
            </div>

            {/* AI Twins Grid */}
            {aiTwins.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                    <Bot className="w-16 h-16 text-slate-300 mb-4" />
                    <h3 className="text-lg font-bold text-slate-900 mb-2">AI 트윈이 없습니다</h3>
                    <p className="text-slate-600 mb-6">첫 번째 AI 트윈을 생성해보세요!</p>
                    <button
                        onClick={handleCreateNew}
                        className="flex items-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
                    >
                        <Plus size={18} />
                        Create First AI Twin
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {aiTwins.map(twin => (
                        <AITwinCard
                            key={twin.id}
                            twin={twin}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                        />
                    ))}
                </div>
            )}

            {/* Wizard Modal */}
            {showWizard && (
                <AITwinWizard
                    twin={editingTwin}
                    onSave={handleSaveTwin}
                    onCancel={() => {
                        setShowWizard(false);
                        setEditingTwin(undefined);
                    }}
                />
            )}
        </div>
    );
};

export default UserAITwin;
