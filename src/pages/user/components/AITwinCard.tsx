import { Pencil, Trash2, Shield } from 'lucide-react';
import type { AITwin } from '../data/userAITwinData';

interface AITwinCardProps {
    twin: AITwin;
    onEdit: (twin: AITwin) => void;
    onDelete: (twin: AITwin) => void;
}

export const AITwinCard: React.FC<AITwinCardProps> = ({ twin, onEdit, onDelete }) => {
    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('ko-KR', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        });
    };

    return (
        <div className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-lg transition-all duration-200 group">
            <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-lg font-bold text-slate-900">{twin.name}</h3>
                        {twin.isDefault && (
                            <span className="flex items-center gap-1 px-2 py-0.5 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                                <Shield size={12} />
                                Default
                            </span>
                        )}
                    </div>
                    <p className="text-sm text-slate-600 font-medium">{twin.role}</p>
                </div>
            </div>

            <p className="text-sm text-slate-700 mb-4 line-clamp-2">
                {twin.description}
            </p>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <span className="text-xs text-slate-500">
                    Modified: {formatDate(twin.updatedAt)}
                </span>
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => onEdit(twin)}
                        className="p-2 text-slate-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                        title="Edit"
                    >
                        <Pencil size={16} />
                    </button>
                    {!twin.isDefault && (
                        <button
                            onClick={() => onDelete(twin)}
                            className="p-2 text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete"
                        >
                            <Trash2 size={16} />
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};
