import type { Member } from './member.types';
import defaultMember from '@/assets/default-member.svg';
import Linkedin from '@/assets/linkedin.svg';
import Github from '@/assets/github.svg';
import { Globe } from 'lucide-react';
import './member-card.scss';

interface MemberCardProps {
    member: Member;
}

export default function MemberCard({ member }: MemberCardProps) {
    return (
        <article className="member-card">
            <img
                className="member-image"
                src={member.imageUrl || defaultMember}
                alt={`${member.firstName} ${member.lastName}`}
                loading="lazy"
                onError={(event) => {
                    if (event.currentTarget.getAttribute('src') !== defaultMember) {
                        event.currentTarget.src = defaultMember;
                    }
                }}
            />

            <div className="member-info">
                <h3 className="member-name">
                    {member.firstName} {member.lastName}
                </h3>

                <p className="member-role">{member.role}</p>

                <div className="member-socials">
                    {member.linkedin && (
                        <a href={member.linkedin}
                           target="_blank"
                           rel="noopener noreferrer"
                           aria-label="LinkedIn"
                        >
                            <img src={Linkedin} alt ="" />
                        </a>
                    )}

                    {member.github && (
                        <a href={member.github}
                           target="_blank"
                           rel="noopener noreferrer"
                           aria-label="GitHub"
                        >
                            <img src={Github} alt ="" />
                        </a>
                    )}

                    {member.portfolio && (
                        <a href={member.portfolio}
                           target="_blank"
                           rel="noopener noreferrer"
                           aria-label="Portfolio"
                        >
                            <Globe />
                        </a>
                    )}
                </div>
            </div>
        </article>
    )
}