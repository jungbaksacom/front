import React from 'react';
import { Clock, User, RotateCcw, Eye } from 'lucide-react';
import type { StrategyVersion } from '../data/corporateAITwinData';

interface VersionHistoryProps {
    versions: StrategyVersion[];
    currentVersion: number;
    onViewVersion: (version: StrategyVersion) => void;
    onRollback: (version: StrategyVersion) => void;
}

export const VersionHistory: React.FC<VersionHistoryProps> = ({
    versions,
    currentVersion,
    onViewVersion,
    onRollback
}) => {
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

    return (
        <div className="space-y-3">
            {versions.map((version) => {
                const isCurrent = version.version === currentVersion;

                return (
                    <div
                        key={version.version}
                        className={`p-4 rounded-lg border transition-all ${isCurrent
                            ? 'bg-primary-50 border-primary-200'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                            }`}
                    >
                        <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-2">
                                <div
                                    className={`w-2 h-2 rounded-full ${isCurrent ? 'bg-primary-600' : 'bg-slate-300'
                                        }`}
                                />
                                <h4 className="font-semibold text-slate-900">
                                    Version {version.version}
                                    {isCurrent && (
                                        <span className="ml-2 text-xs font-medium text-primary-600">
                                            (Current)
                                        </span>
                                    )}
                                </h4>
                            </div>
                        </div>

                        <div className="space-y-1 text-sm text-slate-600 ml-4">
                            <div className="flex items-center gap-2">
                                <Clock size={14} />
                                <span>{formatDate(version.timestamp)}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <User size={14} />
                                <span>Saved by {version.savedBy}</span>
                            </div>
                        </div>

                        <div className="flex gap-2 mt-3 ml-4">
                            <button
                                onClick={() => onViewVersion(version)}
                                className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
                            >
                                <Eye size={14} />
                                View
                            </button>
                            {!isCurrent && (
                                <button
                                    onClick={() => onRollback(version)}
                                    className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-primary-700 bg-primary-50 border border-primary-200 rounded-lg hover:bg-primary-100 transition-colors"
                                >
                                    <RotateCcw size={14} />
                                    Rollback
                                </button>
                            )}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};
