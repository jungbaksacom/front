import React, { useState } from 'react';
import { Upload, FileText, CheckCircle2, ArrowRight, Loader2, Save, RotateCcw } from 'lucide-react';

interface DataCollectionWorkflowProps {
    title: string;
    description: string;
    documentTypes: string[];
    initialData: any;
    FormComponent: React.ComponentType<{ data: any, onChange: (field: string, value: any) => void }>;
    onSave: (data: any) => Promise<void>;
}

type WorkflowStep = 'upload' | 'processing' | 'review' | 'complete';

export const DataCollectionWorkflow: React.FC<DataCollectionWorkflowProps> = ({
    title,
    description,
    documentTypes,
    initialData,
    FormComponent,
    onSave
}) => {
    const [step, setStep] = useState<WorkflowStep>('upload');
    const [formData, setFormData] = useState(initialData);
    const [isSaving, setIsSaving] = useState(false);
    const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setUploadedFiles(Array.from(e.target.files));
            setStep('processing');
            // Simulate LLM Processing
            setTimeout(() => {
                // In a real app, we would merge extracted data here
                setStep('review');
            }, 3000);
        }
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            await onSave(formData);
            setStep('complete');
        } catch (error) {
            console.error("Save failed", error);
        } finally {
            setIsSaving(false);
        }
    };

    const handleChange = (field: string, value: any) => {
        setFormData((prev: any) => ({ ...prev, [field]: value }));
    };

    // Skip upload if user wants manual entry
    const handleManualEntry = () => {
        setStep('review');
    };

    return (
        <div className="flex flex-col h-full">
            {/* Progress Stepper */}
            <div className="border-b border-slate-200 bg-slate-50 px-8 py-4">
                <div className="flex items-center justify-between max-w-3xl mx-auto">
                    <StepIndicator
                        current={step}
                        step="upload"
                        label="문서 업로드"
                        icon={<Upload size={18} />}
                    />
                    <ArrowRight className="text-slate-300" size={16} />
                    <StepIndicator
                        current={step}
                        step="processing"
                        label="AI 분석"
                        icon={<FileText size={18} />}
                    />
                    <ArrowRight className="text-slate-300" size={16} />
                    <StepIndicator
                        current={step}
                        step="review"
                        label="검토 및 수정"
                        icon={<CheckCircle2 size={18} />}
                    />
                </div>
            </div>

            <div className="flex-1 p-8 overflow-y-auto">
                {step === 'upload' && (
                    <div className="max-w-2xl mx-auto text-center mt-12">
                        <h2 className="text-2xl font-bold text-slate-900 mb-4">{title}</h2>
                        <p className="text-slate-600 mb-8">{description}</p>

                        <div className="border-2 border-dashed border-slate-300 rounded-xl p-12 hover:border-primary-500 hover:bg-primary-50 transition-colors cursor-pointer relative group">
                            <input
                                type="file"
                                multiple
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                onChange={handleFileUpload}
                            />
                            <div className="flex flex-col items-center gap-4">
                                <div className="w-16 h-16 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                    <Upload size={32} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-slate-900">문서를 드래그하거나 클릭하여 업로드</h3>
                                    <p className="text-sm text-slate-500 mt-2">
                                        지원 포맷: {documentTypes.join(', ')}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 flex items-center justify-center gap-4">
                            <div className="h-px bg-slate-200 w-full max-w-[100px]"></div>
                            <span className="text-slate-400 text-sm">또는</span>
                            <div className="h-px bg-slate-200 w-full max-w-[100px]"></div>
                        </div>

                        <button
                            onClick={handleManualEntry}
                            className="mt-6 text-slate-600 hover:text-primary-600 font-medium underline underline-offset-4"
                        >
                            직접 정보 입력하기
                        </button>
                    </div>
                )}

                {step === 'processing' && (
                    <div className="flex flex-col items-center justify-center h-full min-h-[400px]">
                        <div className="relative">
                            <div className="w-20 h-20 border-4 border-slate-100 border-t-primary-600 rounded-full animate-spin"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <FileText className="text-primary-600 animate-pulse" size={24} />
                            </div>
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mt-6">문서를 분석하고 있습니다</h3>
                        <p className="text-slate-500 mt-2">AI가 문서에서 주요 정보를 추출하여 프로필을 구성합니다.</p>
                        <div className="mt-8 space-y-2 w-full max-w-sm">
                            <div className="text-sm text-slate-600 flex justify-between">
                                <span>데이터 추출 중...</span>
                                <span>75%</span>
                            </div>
                            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                <div className="h-full bg-primary-600 w-3/4 animate-pulse"></div>
                            </div>
                        </div>
                    </div>
                )}

                {step === 'review' && (
                    <div className="max-w-5xl mx-auto">
                        <div className="flex items-center justify-between mb-8">
                            <div>
                                <h2 className="text-xl font-bold text-slate-900">추출 정보 확인</h2>
                                <p className="text-slate-500 text-sm">AI가 추출한 정보를 확인하고 필요한 내용을 수정해주세요.</p>
                            </div>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => setStep('upload')}
                                    className="px-4 py-2 text-slate-600 hover:bg-slate-50 rounded-lg flex items-center gap-2 transition-colors"
                                >
                                    <RotateCcw size={18} />
                                    다시 업로드
                                </button>
                                <button
                                    onClick={handleSave}
                                    disabled={isSaving}
                                    className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 flex items-center gap-2 shadow-sm transition-colors"
                                >
                                    {isSaving ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />}
                                    저장하기
                                </button>
                            </div>
                        </div>

                        <div className="bg-white">
                            <FormComponent data={formData} onChange={handleChange} />
                        </div>
                    </div>
                )}

                {step === 'complete' && (
                    <div className="flex flex-col items-center justify-center h-full min-h-[400px]">
                        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                            <CheckCircle2 size={40} />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900">프로필 저장이 완료되었습니다!</h2>
                        <p className="text-slate-600 mt-2 text-center max-w-md">
                            입력하신 정보가 데이터베이스에 성공적으로 저장되었습니다.<br />
                            이제 맞춤형 매칭 서비스를 이용하실 수 있습니다.
                        </p>
                        <div className="mt-8 flex gap-4">
                            <button
                                onClick={() => setStep('review')}
                                className="px-6 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50"
                            >
                                정보 수정하기
                            </button>
                            <button className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 shadow-sm">
                                대시보드로 이동
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

const StepIndicator = ({ current, step, label, icon }: { current: string, step: string, label: string, icon: React.ReactNode }) => {
    const steps = ['upload', 'processing', 'review', 'complete'];
    const currentIndex = steps.indexOf(current);
    const stepIndex = steps.indexOf(step);

    const isActive = current === step;
    const isCompleted = currentIndex > stepIndex;

    let baseClass = "flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-colors";
    if (isActive) baseClass += " bg-primary-600 text-white shadow-sm";
    else if (isCompleted) baseClass += " text-primary-600 bg-primary-50";
    else baseClass += " text-slate-400";

    return (
        <div className={baseClass}>
            {icon}
            <span>{label}</span>
        </div>
    );
};
