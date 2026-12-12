import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import MemberCard from '../MemberCard/MemberCard';
import type { Member } from '../MemberCard/member.types';
import './members-grid.scss';

interface MembersGridProps {
    members: Member[];
}

const MEMBERS_PER_PAGE = 6;

export default function MembersGrid({ members }: MembersGridProps) {
    const [currentPage, setCurrentPage] = useState(1);

    const totalPages = Math.ceil(members.length / MEMBERS_PER_PAGE);
    const startIndex = (currentPage - 1) * MEMBERS_PER_PAGE;

    const visibleMembers = members.slice(startIndex, startIndex + MEMBERS_PER_PAGE);

    return (
        <div className="members-grid-container">
            <div className="members-grid">
                {visibleMembers.map((member, index) => (
                    <MemberCard
                        key={startIndex + index}
                        member={member}
                    />
                ))}
            </div>

            {totalPages > 1 && (
                <nav className="members-pagination" aria-label="Paginacja kadry">
                    <button
                        type="button"
                        onClick={() => setCurrentPage(currentPage - 1)}
                        disabled={currentPage === 1}
                        aria-label="Poprzednia strona"
                    >
                        <ChevronLeft />
                    </button>

                    {Array.from({ length: totalPages }, (_, index) => {
                        const page = index + 1;

                        return (
                            <button
                                type="button"
                                key={page}
                                className={currentPage === page ? 'active' : ''}
                                onClick={() => setCurrentPage(page)}
                                aria-current={currentPage === page ? 'page' : undefined}
                            >
                                {page}
                            </button>
                        );
                    })}

                    <button
                        type="button"
                        onClick={() => setCurrentPage(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        aria-label="Następna strona"
                    >
                        <ChevronRight />
                    </button>
                </nav>
            )}
        </div>
    )
}