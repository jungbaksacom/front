import React from 'react';
import { X, Clock, User } from 'lucide-react';
import type { StrategyVersion } from '../data/corporateAITwinData';

interface VersionModalProps {
    version: StrategyVersion | null;
    onClose: () => void;
    onRollback?: (version: StrategyVersion) => void;
    currentVersion: number;
}

export const VersionModal: React.FC<VersionModalProps> = ({
    version,
    onClose,
    onRollback,
    currentVersion
}) => {
    if (!version) return null;

    const formatDate = (timestamp: string) => {
        const date = new Date(timestamp);
        return date.toLocaleString('ko-KR', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const isCurrent = version.version === currentVersion;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-slate-200">
                    <div>
                        <h2 className="text-xl font-bold text-slate-900">
                            Version {version.version}
                            {isCurrent && (
                                <span className="ml-2 text-sm font-medium text-primary-600">
                                    (Current)
                                </span>
                            )}
                        </h2>
                        <div className="flex items-center gap-4 mt-2 text-sm text-slate-600">
                            <div className="flex items-center gap-1">
                                <Clock size={14} />
                                <span>{formatDate(version.timestamp)}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <User size={14} />
                                <span>{version.savedBy}</span>
                            </div>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 text-slate-400 hover:text-slate-600 transition-colors"
                    >
                        <X size={24} />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {/* Mission */}
                    <div>
                        <h3 className="text-sm font-semibold text-slate-700 mb-2">Mission</h3>
                        <p className="text-slate-900 whitespace-pre-wrap">{version.data.mission}</p>
                    </div>

                    {/* Vision */}
                    <div>
                        <h3 className="text-sm font-semibold text-slate-700 mb-2">Vision</h3>
                        <p className="text-slate-900 whitespace-pre-wrap">{version.data.vision}</p>
                    </div>

                    {/* Short-term KPIs */}
                    <div>
                        <h3 className="text-sm font-semibold text-slate-700 mb-2">Short-term KPIs</h3>
                        <ul className="space-y-1">
                            {version.data.shortTermKPIs.map((kpi, index) => (
                                <li key={index} className="flex items-start gap-2 text-slate-900">
                                    <span className="text-primary-600 mt-1">•</span>
                                    <span>{kpi}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Long-term KPIs */}
                    <div>
                        <h3 className="text-sm font-semibold text-slate-700 mb-2">Mid/Long-term KPIs</h3>
                        <ul className="space-y-1">
                            {version.data.longTermKPIs.map((kpi, index) => (
                                <li key={index} className="flex items-start gap-2 text-slate-900">
                                    <span className="text-primary-600 mt-1">•</span>
                                    <span>{kpi}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* CEO Philosophy */}
                    <div>
                        <h3 className="text-sm font-semibold text-slate-700 mb-2">
                            CEO Philosophy & Decision Criteria
                        </h3>
                        <p className="text-slate-900 whitespace-pre-wrap">{version.data.ceoPhilosophy}</p>
                    </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-end gap-3 p-6 border-t border-slate-200">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                        Close
                    </button>
                    {!isCurrent && onRollback && (
                        <button
                            onClick={() => {
                                onRollback(version);
                                onClose();
                            }}
                            className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-colors"
                        >
                            Rollback to this version
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};
