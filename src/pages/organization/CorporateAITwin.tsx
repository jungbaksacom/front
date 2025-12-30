import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Brain, ChevronDown, ChevronUp, ExternalLink, Save, History, Plus, X } from 'lucide-react';
import { mockRAGSummary, mockVersionHistory } from './data/corporateAITwinData';
import type { StrategyVersion } from './data/corporateAITwinData';
import { VersionHistory } from './components/VersionHistory';
import { VersionModal } from './components/VersionModal';

const CorporateAITwin = () => {
    const { currentOrg, user } = useAuth();

    // State for collapsible sections
    const [showCompanyProfile, setShowCompanyProfile] = useState(true);
    const [showKnowledgeDB, setShowKnowledgeDB] = useState(true);
    const [showVersionHistory, setShowVersionHistory] = useState(false);

    // State for version management
    const [versions, setVersions] = useState<StrategyVersion[]>(mockVersionHistory);
    const [currentVersion, setCurrentVersion] = useState(mockVersionHistory[0].version);
    const [selectedVersion, setSelectedVersion] = useState<StrategyVersion | null>(null);

    // State for form data
    const [formData, setFormData] = useState(mockVersionHistory[0].data);
    const [hasChanges, setHasChanges] = useState(false);

    // State for KPI inputs
    const [newShortTermKPI, setNewShortTermKPI] = useState('');
    const [newLongTermKPI, setNewLongTermKPI] = useState('');

    const handleInputChange = (field: string, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        setHasChanges(true);
    };

    const handleAddKPI = (type: 'short' | 'long') => {
        if (type === 'short' && newShortTermKPI.trim()) {
            handleInputChange('shortTermKPIs', [...formData.shortTermKPIs, newShortTermKPI.trim()]);
            setNewShortTermKPI('');
        } else if (type === 'long' && newLongTermKPI.trim()) {
            handleInputChange('longTermKPIs', [...formData.longTermKPIs, newLongTermKPI.trim()]);
            setNewLongTermKPI('');
        }
    };

    const handleRemoveKPI = (type: 'short' | 'long', index: number) => {
        if (type === 'short') {
            const updated = formData.shortTermKPIs.filter((_, i) => i !== index);
            handleInputChange('shortTermKPIs', updated);
        } else {
            const updated = formData.longTermKPIs.filter((_, i) => i !== index);
            handleInputChange('longTermKPIs', updated);
        }
    };

    const handleSave = () => {
        const newVersion: StrategyVersion = {
            version: currentVersion + 1,
            timestamp: new Date().toISOString(),
            savedBy: user?.name || '사용자',
            data: formData
        };

        setVersions([newVersion, ...versions]);
        setCurrentVersion(newVersion.version);
        setHasChanges(false);

        // Show success message (in real app, this would be a toast notification)
        alert(`Version ${newVersion.version} saved successfully!`);
    };

    const handleViewVersion = (version: StrategyVersion) => {
        setSelectedVersion(version);
    };

    const handleRollback = (version: StrategyVersion) => {
        const newVersion: StrategyVersion = {
            version: currentVersion + 1,
            timestamp: new Date().toISOString(),
            savedBy: user?.name || '사용자',
            data: version.data
        };

        setVersions([newVersion, ...versions]);
        setCurrentVersion(newVersion.version);
        setFormData(version.data);
        setHasChanges(false);

        alert(`Rolled back to Version ${version.version}. Created new Version ${newVersion.version}.`);
    };

    if (!currentOrg) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
                <Brain className="w-16 h-16 text-slate-300 mb-4" />
                <h2 className="text-xl font-bold text-slate-900 mb-2">선택된 조직이 없습니다</h2>
                <p className="text-slate-600 mb-8">Corporate AI Twin을 관리하려면 먼저 조직을 선택해주세요.</p>
                <Link to="/select-org" className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
                    조직 선택하러 가기
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8 max-w-7xl">
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center gap-3 mb-2">
                    <Brain className="w-6 h-6 text-primary-600" />
                    <h1 className="text-2xl font-bold text-slate-900">기업 AI 트윈 관리</h1>
                </div>
                <p className="text-slate-600">
                    AI 기반 기업 정보와 전략 정보를 통합 관리합니다
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">
                    {/* RAG Auto-Populated Section */}
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-4 border-b border-slate-200">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                                <h2 className="text-lg font-bold text-slate-900">Auto-Populated Data (RAG)</h2>
                                <span className="text-xs text-slate-500 ml-auto">Read-Only</span>
                            </div>
                        </div>

                        <div className="p-6 space-y-4">
                            {/* Company Profile Summary */}
                            <div className="border border-slate-200 rounded-lg overflow-hidden">
                                <button
                                    onClick={() => setShowCompanyProfile(!showCompanyProfile)}
                                    className="w-full flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100 transition-colors"
                                >
                                    <h3 className="font-semibold text-slate-900">Company Profile Summary</h3>
                                    {showCompanyProfile ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                                </button>
                                {showCompanyProfile && (
                                    <div className="p-4 bg-white">
                                        <p className="text-slate-700 whitespace-pre-line mb-3">
                                            {mockRAGSummary.companyProfile.summary}
                                        </p>
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-slate-500">
                                                Last Updated: {mockRAGSummary.companyProfile.lastUpdated}
                                            </span>
                                            <Link
                                                to={mockRAGSummary.companyProfile.sourceLink}
                                                className="flex items-center gap-1 text-primary-600 hover:text-primary-700 font-medium"
                                            >
                                                View Source
                                                <ExternalLink size={14} />
                                            </Link>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Knowledge DB Summary */}
                            <div className="border border-slate-200 rounded-lg overflow-hidden">
                                <button
                                    onClick={() => setShowKnowledgeDB(!showKnowledgeDB)}
                                    className="w-full flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100 transition-colors"
                                >
                                    <h3 className="font-semibold text-slate-900">Common Knowledge Summary</h3>
                                    {showKnowledgeDB ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                                </button>
                                {showKnowledgeDB && (
                                    <div className="p-4 bg-white">
                                        <p className="text-slate-700 whitespace-pre-line mb-3">
                                            {mockRAGSummary.knowledgeDB.summary}
                                        </p>
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-slate-500">
                                                Last Updated: {mockRAGSummary.knowledgeDB.lastUpdated}
                                            </span>
                                            <Link
                                                to={mockRAGSummary.knowledgeDB.sourceLink}
                                                className="flex items-center gap-1 text-primary-600 hover:text-primary-700 font-medium"
                                            >
                                                View Source
                                                <ExternalLink size={14} />
                                            </Link>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Manual Input Section */}
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                        <div className="bg-gradient-to-r from-purple-50 to-pink-50 px-6 py-4 border-b border-slate-200">
                            <h2 className="text-lg font-bold text-slate-900">Strategic Information (Manual Input)</h2>
                        </div>

                        <div className="p-6 space-y-6">
                            {/* Mission */}
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    Mission Statement
                                </label>
                                <textarea
                                    value={formData.mission}
                                    onChange={(e) => handleInputChange('mission', e.target.value)}
                                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all resize-none"
                                    rows={3}
                                    placeholder="기업의 미션을 입력하세요..."
                                />
                            </div>

                            {/* Vision */}
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    Vision Statement
                                </label>
                                <textarea
                                    value={formData.vision}
                                    onChange={(e) => handleInputChange('vision', e.target.value)}
                                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all resize-none"
                                    rows={3}
                                    placeholder="기업의 비전을 입력하세요..."
                                />
                            </div>

                            {/* Short-term KPIs */}
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    Short-term KPIs
                                </label>
                                <div className="space-y-2 mb-3">
                                    {formData.shortTermKPIs.map((kpi, index) => (
                                        <div key={index} className="flex items-center gap-2 group">
                                            <span className="text-primary-600">•</span>
                                            <span className="flex-1 text-slate-900">{kpi}</span>
                                            <button
                                                onClick={() => handleRemoveKPI('short', index)}
                                                className="opacity-0 group-hover:opacity-100 p-1 text-red-500 hover:bg-red-50 rounded transition-all"
                                            >
                                                <X size={16} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        value={newShortTermKPI}
                                        onChange={(e) => setNewShortTermKPI(e.target.value)}
                                        onKeyPress={(e) => e.key === 'Enter' && handleAddKPI('short')}
                                        className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                                        placeholder="새로운 단기 KPI 입력..."
                                    />
                                    <button
                                        onClick={() => handleAddKPI('short')}
                                        className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center gap-1"
                                    >
                                        <Plus size={16} />
                                        Add
                                    </button>
                                </div>
                            </div>

                            {/* Long-term KPIs */}
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    Mid/Long-term KPIs
                                </label>
                                <div className="space-y-2 mb-3">
                                    {formData.longTermKPIs.map((kpi, index) => (
                                        <div key={index} className="flex items-center gap-2 group">
                                            <span className="text-primary-600">•</span>
                                            <span className="flex-1 text-slate-900">{kpi}</span>
                                            <button
                                                onClick={() => handleRemoveKPI('long', index)}
                                                className="opacity-0 group-hover:opacity-100 p-1 text-red-500 hover:bg-red-50 rounded transition-all"
                                            >
                                                <X size={16} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        value={newLongTermKPI}
                                        onChange={(e) => setNewLongTermKPI(e.target.value)}
                                        onKeyPress={(e) => e.key === 'Enter' && handleAddKPI('long')}
                                        className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                                        placeholder="새로운 중장기 KPI 입력..."
                                    />
                                    <button
                                        onClick={() => handleAddKPI('long')}
                                        className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center gap-1"
                                    >
                                        <Plus size={16} />
                                        Add
                                    </button>
                                </div>
                            </div>

                            {/* CEO Philosophy */}
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    CEO Philosophy & Decision Criteria
                                </label>
                                <textarea
                                    value={formData.ceoPhilosophy}
                                    onChange={(e) => handleInputChange('ceoPhilosophy', e.target.value)}
                                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all resize-none"
                                    rows={8}
                                    placeholder="CEO의 경영 철학과 의사결정 기준을 입력하세요..."
                                />
                            </div>

                            {/* Action Buttons */}
                            <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                                <button
                                    onClick={() => setShowVersionHistory(!showVersionHistory)}
                                    className="flex items-center gap-2 px-4 py-2 text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
                                >
                                    <History size={18} />
                                    View History
                                </button>
                                <button
                                    onClick={handleSave}
                                    disabled={!hasChanges}
                                    className={`flex items-center gap-2 px-6 py-2 rounded-lg transition-colors ${hasChanges
                                        ? 'bg-primary-600 text-white hover:bg-primary-700'
                                        : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                                        }`}
                                >
                                    <Save size={18} />
                                    Save Changes
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Version History Sidebar */}
                <div className="lg:col-span-1">
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden sticky top-4">
                        <div className="bg-gradient-to-r from-amber-50 to-orange-50 px-6 py-4 border-b border-slate-200">
                            <div className="flex items-center justify-between">
                                <h2 className="text-lg font-bold text-slate-900">Version History</h2>
                                <button
                                    onClick={() => setShowVersionHistory(!showVersionHistory)}
                                    className="lg:hidden p-1 text-slate-600 hover:text-slate-900"
                                >
                                    {showVersionHistory ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                                </button>
                            </div>
                        </div>

                        <div className={`p-4 max-h-[600px] overflow-y-auto ${!showVersionHistory && 'hidden lg:block'}`}>
                            <VersionHistory
                                versions={versions}
                                currentVersion={currentVersion}
                                onViewVersion={handleViewVersion}
                                onRollback={handleRollback}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Version Modal */}
            <VersionModal
                version={selectedVersion}
                onClose={() => setSelectedVersion(null)}
                onRollback={handleRollback}
                currentVersion={currentVersion}
            />
        </div>
    );
};

export default CorporateAITwin;
