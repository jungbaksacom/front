import { useState, useEffect } from 'react';
import { ArrowLeft, Save, Download, Copy, Share2 } from 'lucide-react';

interface Props {
    artifact: {
        id: string;
        title: string;
        type: 'markdown' | 'code' | 'text';
        content: string;
        timestamp: string;
    } | null;
    onBack: () => void;
}

const DocumentEditor = ({ artifact, onBack }: Props) => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        if (artifact) {
            setTitle(artifact.title);
            setContent(artifact.content);
        }
    }, [artifact]);

    const handleSave = () => {
        setIsSaving(true);
        // Simulate save
        setTimeout(() => {
            setIsSaving(false);
            alert('문서가 저장되었습니다.');
        }, 800);
    };

    if (!artifact) return null;

    return (
        <div className="flex flex-col h-full bg-white">
            {/* Toolbar */}
            <div className="flex items-center justify-between px-6 py-3 border-b border-slate-200 bg-slate-50/50">
                <div className="flex items-center gap-4">
                    <button
                        onClick={onBack}
                        className="flex items-center gap-1.5 text-slate-600 hover:text-slate-900 bg-white border border-slate-200 px-3 py-1.5 rounded-lg hover:shadow-sm transition-all"
                    >
                        <ArrowLeft size={16} />
                        <span className="text-sm font-bold">채팅으로 돌아가기</span>
                    </button>
                    <div className="h-6 w-px bg-slate-200 mx-2"></div>
                    <div>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="text-lg font-bold bg-transparent border-none focus:outline-none focus:ring-0 text-slate-900 w-64 md:w-96"
                            placeholder="문서 제목"
                        />
                        <p className="text-xs text-slate-500">
                            최종 수정: {new Date().toLocaleTimeString()} · AI 생성됨
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <button className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg" title="복사">
                        <Copy size={18} />
                    </button>
                    <button className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg" title="내보내기">
                        <Download size={18} />
                    </button>
                    <button className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg" title="공유">
                        <Share2 size={18} />
                    </button>
                    <button
                        onClick={handleSave}
                        disabled={isSaving}
                        className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors ml-2 disabled:opacity-70"
                    >
                        <Save size={18} />
                        {isSaving ? '저장 중...' : '저장'}
                    </button>
                </div>
            </div>

            {/* Editor Area */}
            <div className="flex-1 relative">
                <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="w-full h-full p-8 resize-none focus:outline-none text-slate-800 leading-relaxed overflow-y-auto selection:bg-primary-100 selection:text-primary-900 font-mono text-sm"
                    spellCheck={false}
                    placeholder="문서 내용을 입력하세요..."
                />
            </div>

            {/* Status Bar */}
            <div className="px-6 py-2 bg-slate-50 border-t border-slate-200 flex justify-between items-center text-xs text-slate-500">
                <div className="flex gap-4">
                    <span>{content.length} characters</span>
                    <span>{content.split(/\s+/).filter(Boolean).length} words</span>
                </div>
                <div>
                    Markdown Supported
                </div>
            </div>
        </div>
    );
};

export default DocumentEditor;
