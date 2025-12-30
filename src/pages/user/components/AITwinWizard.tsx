import { useState } from 'react';
import { X, ArrowLeft, ArrowRight, Loader2, Sparkles } from 'lucide-react';
import { generatePromptFromRole } from '../data/userAITwinData';
import type { AITwin } from '../data/userAITwinData';

interface AITwinWizardProps {
    twin?: AITwin; // If editing existing twin
    onSave: (twinData: Partial<AITwin>) => void;
    onCancel: () => void;
}

export const AITwinWizard: React.FC<AITwinWizardProps> = ({ twin, onSave, onCancel }) => {
    const [step, setStep] = useState(1);
    const [isGenerating, setIsGenerating] = useState(false);

    const [formData, setFormData] = useState({
        name: twin?.name || '',
        role: twin?.role || '',
        description: twin?.description || '',
        prompt: twin?.prompt || ''
    });

    const handleNext = async () => {
        if (step === 1) {
            // Move to step 2 (generating prompt)
            setStep(2);
            setIsGenerating(true);

            // Simulate LLM prompt generation
            setTimeout(() => {
                const generatedPrompt = generatePromptFromRole(formData.role, formData.description);
                setFormData(prev => ({ ...prev, prompt: generatedPrompt }));
                setIsGenerating(false);
                setStep(3);
            }, 2000);
        } else if (step === 3) {
            // Save the AI twin
            onSave(formData);
        }
    };

    const handleBack = () => {
        if (step === 3) {
            setStep(1);
        }
    };

    const canProceed = () => {
        if (step === 1) {
            return formData.name.trim() && formData.role.trim() && formData.description.trim();
        }
        if (step === 3) {
            return formData.prompt.trim();
        }
        return false;
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-slate-200">
                    <div>
                        <h2 className="text-xl font-bold text-slate-900">
                            {twin ? 'Edit AI Twin' : 'Create New AI Twin'}
                        </h2>
                        <p className="text-sm text-slate-600 mt-1">
                            Step {step} of 3
                        </p>
                    </div>
                    <button
                        onClick={onCancel}
                        className="p-2 text-slate-400 hover:text-slate-600 transition-colors"
                    >
                        <X size={24} />
                    </button>
                </div>

                {/* Progress Bar */}
                <div className="px-6 pt-4">
                    <div className="flex items-center gap-2">
                        {[1, 2, 3].map((s) => (
                            <div
                                key={s}
                                className={`flex-1 h-2 rounded-full transition-all ${s <= step ? 'bg-primary-600' : 'bg-slate-200'
                                    }`}
                            />
                        ))}
                    </div>
                    <div className="flex justify-between mt-2 text-xs text-slate-600">
                        <span>Basic Info</span>
                        <span>Generate</span>
                        <span>Review</span>
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6">
                    {step === 1 && (
                        <div className="space-y-6 animate-fade-in">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    AI Twin Name *
                                </label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                                    placeholder="예: 프로젝트 매니저, 투자 분석가, 마케팅 전문가"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    Role *
                                </label>
                                <input
                                    type="text"
                                    value={formData.role}
                                    onChange={(e) => setFormData(prev => ({ ...prev, role: e.target.value }))}
                                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                                    placeholder="예: 프로젝트 관리 전문가, 투자 분석 전문가"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    Basic Description *
                                </label>
                                <textarea
                                    value={formData.description}
                                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all resize-none"
                                    rows={4}
                                    placeholder="이 AI 트윈이 수행할 역할과 업무를 간단히 설명하세요..."
                                />
                                <p className="text-xs text-slate-500 mt-2">
                                    AI가 이 설명을 바탕으로 상세한 프롬프트를 자동 생성합니다.
                                </p>
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="flex flex-col items-center justify-center py-12 animate-fade-in">
                            <div className="p-4 bg-purple-100 rounded-full mb-4">
                                <Sparkles className="text-purple-600 animate-pulse" size={32} />
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 mb-2">
                                AI가 프롬프트를 생성하고 있습니다...
                            </h3>
                            <p className="text-slate-600 mb-6">
                                입력하신 정보를 바탕으로 최적의 프롬프트를 작성 중입니다.
                            </p>
                            <Loader2 className="text-primary-600 animate-spin" size={40} />
                        </div>
                    )}

                    {step === 3 && (
                        <div className="space-y-4 animate-fade-in">
                            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                                <p className="text-sm text-green-800 flex items-center gap-2">
                                    <Sparkles size={16} />
                                    프롬프트가 생성되었습니다! 아래 내용을 검토하고 필요시 수정하세요.
                                </p>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    Generated Prompt (수정 가능)
                                </label>
                                <textarea
                                    value={formData.prompt}
                                    onChange={(e) => setFormData(prev => ({ ...prev, prompt: e.target.value }))}
                                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all resize-none font-mono text-sm"
                                    rows={16}
                                />
                                <p className="text-xs text-slate-500 mt-2">
                                    생성된 프롬프트를 자유롭게 수정할 수 있습니다.
                                </p>
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between p-6 border-t border-slate-200 bg-slate-50">
                    <button
                        onClick={onCancel}
                        className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors"
                    >
                        Cancel
                    </button>
                    <div className="flex items-center gap-2">
                        {step === 3 && (
                            <button
                                onClick={handleBack}
                                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
                            >
                                <ArrowLeft size={16} />
                                Back
                            </button>
                        )}
                        <button
                            onClick={handleNext}
                            disabled={!canProceed() || isGenerating}
                            className={`flex items-center gap-2 px-6 py-2 text-sm font-medium rounded-lg transition-colors ${canProceed() && !isGenerating
                                    ? 'bg-primary-600 text-white hover:bg-primary-700'
                                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                                }`}
                        >
                            {step === 3 ? (
                                <>
                                    {twin ? 'Update' : 'Create'}
                                </>
                            ) : (
                                <>
                                    Next
                                    <ArrowRight size={16} />
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
