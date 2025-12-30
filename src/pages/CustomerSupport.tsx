import React, { useState } from 'react';
import { Search, ChevronLeft, ChevronRight, MessageCircle, AlertTriangle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Mock Data for FAQs
const faqData = Array.from({ length: 15 }).map((_, i) => ({
    id: i + 1,
    title: i === 0 ? 'FAQ는 게시판 형태로 구현' : `서비스 이용 관련 자주 묻는 질문입니다. (${15 - i})`,
    author: '관리자',
    date: '2024.06.20',
    content: '이용자가 가장 자주 묻는 질문에 대한 답변입니다. 서비스 이용에 참고 부탁드립니다.'
}));

const CustomerSupport = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [searchQuery, setSearchQuery] = useState('');
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [deleteReason, setDeleteReason] = useState('');

    const itemsPerPage = 10;
    const filteredData = faqData.filter(item => item.title.includes(searchQuery));
    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const currentData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    const handleDeleteSubmit = () => {
        if (!deleteReason.trim()) return alert('탈퇴 사유를 입력해주세요.');
        alert('회원탈퇴 신청이 접수되었습니다.');
        setIsDeleteModalOpen(false);
        setDeleteReason('');
    };

    return (
        <div className="pt-24 pb-20 bg-white min-h-screen">
            <div className="container mx-auto px-4 md:px-6 max-w-6xl">
                <h1 className="text-3xl font-bold text-slate-900 mb-8">고객센터</h1>

                {/* Search Section */}
                <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 mb-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <h2 className="text-lg font-bold text-slate-800">자주 문의하시는 질문</h2>
                        <div className="relative w-full md:w-96">
                            <input
                                type="text"
                                placeholder="Search..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                            />
                            <Search className="absolute left-3 top-2.5 text-slate-400 w-5 h-5" />
                        </div>
                    </div>
                </div>

                {/* FAQ Table */}
                <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm mb-8">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
                                <th className="p-4 w-20 text-center">No</th>
                                <th className="p-4">제목</th>
                                <th className="p-4 w-32 text-center">작성자</th>
                                <th className="p-4 w-32 text-center">작성일</th>
                            </tr>
                        </thead>
                        <tbody>
                            {currentData.length > 0 ? (
                                currentData.map((item) => (
                                    <tr key={item.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                                        <td className="p-4 text-center text-slate-500">{item.id}</td>
                                        <td className="p-4 text-slate-800 hover:text-primary-600 cursor-pointer font-medium">
                                            {item.title}
                                        </td>
                                        <td className="p-4 text-center text-slate-500">{item.author}</td>
                                        <td className="p-4 text-center text-slate-500">{item.date}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={4} className="p-8 text-center text-slate-500">
                                        검색 결과가 없습니다.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="flex justify-center items-center gap-2 mb-16">
                    <button
                        onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                        disabled={currentPage === 1}
                        className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 disabled:opacity-50 transition-colors"
                    >
                        <ChevronLeft className="w-5 h-5" />
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                        <button
                            key={page}
                            onClick={() => setCurrentPage(page)}
                            className={`w-10 h-10 rounded-lg font-medium transition-all ${currentPage === page
                                    ? 'bg-primary-600 text-white shadow-md'
                                    : 'text-slate-600 hover:bg-slate-100'
                                }`}
                        >
                            {page}
                        </button>
                    ))}
                    <button
                        onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                        disabled={currentPage === totalPages}
                        className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 disabled:opacity-50 transition-colors"
                    >
                        <ChevronRight className="w-5 h-5" />
                    </button>
                </div>

                {/* Bottom Section: Contact & Account Deletion */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Contact Info */}
                    <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
                        <div className="flex items-center gap-3 mb-4">
                            <MessageCircle className="w-6 h-6 text-primary-600" />
                            <h3 className="text-xl font-bold text-slate-900">문의처</h3>
                        </div>
                        <div className="space-y-3 text-slate-600">
                            <p>평일 09:00 ~ 18:00 (주말/공휴일 휴무)</p>
                            <p>이메일: support@c-platform.com</p>
                            <p>전화: 02-1234-5678</p>
                            <p className="text-sm text-slate-500 mt-4">
                                * 문의량이 많을 경우 답변이 지연될 수 있습니다.
                            </p>
                        </div>
                    </div>

                    {/* Account Deletion */}
                    <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
                        <div className="flex items-center gap-3 mb-4">
                            <AlertTriangle className="w-6 h-6 text-red-500" />
                            <h3 className="text-xl font-bold text-slate-900">회원탈퇴 안내</h3>
                        </div>
                        <div className="space-y-3 text-slate-600 mb-6">
                            <p>회원 탈퇴 시 모든 데이터가 삭제되며 복구할 수 없습니다.</p>
                            <p>진행 중인 프로젝트가 있다면 종료 후 탈퇴해주세요.</p>
                        </div>
                        <button
                            onClick={() => setIsDeleteModalOpen(true)}
                            className="text-slate-500 hover:text-red-600 font-medium underline transition-colors"
                        >
                            회원 탈퇴하기
                        </button>
                    </div>
                </div>
            </div>

            {/* Account Deletion Modal */}
            <AnimatePresence>
                {isDeleteModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"
                        >
                            <div className="bg-slate-900 p-6 flex justify-between items-center text-white">
                                <h3 className="text-lg font-bold">회원탈퇴</h3>
                                <button onClick={() => setIsDeleteModalOpen(false)} className="text-slate-400 hover:text-white">
                                    <X />
                                </button>
                            </div>

                            <div className="p-8">
                                <p className="text-slate-700 font-medium mb-4">
                                    회원탈퇴 이유를 기술해 주세요.
                                </p>
                                <textarea
                                    value={deleteReason}
                                    onChange={(e) => setDeleteReason(e.target.value)}
                                    placeholder="서비스 이용 중 불편했던 점이나 개선할 점을 알려주시면 적극 반영하겠습니다."
                                    className="w-full h-32 p-4 border border-slate-300 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-primary-500 mb-6"
                                />

                                <div className="flex justify-end gap-3">
                                    <button
                                        onClick={() => setIsDeleteModalOpen(false)}
                                        className="px-5 py-2.5 rounded-lg border border-slate-300 text-slate-600 font-medium hover:bg-slate-50 transition-colors"
                                    >
                                        취소
                                    </button>
                                    <button
                                        onClick={handleDeleteSubmit}
                                        className="px-5 py-2.5 rounded-lg bg-slate-900 text-white font-medium hover:bg-slate-800 transition-colors shadow-lg"
                                    >
                                        회원탈퇴 신청
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default CustomerSupport;
