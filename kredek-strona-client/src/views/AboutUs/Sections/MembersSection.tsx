import MemberCard from '../Components/MemberCard/MemberCard';
import type { Member } from '../Components/MemberCard/member.types';

const exampleMember: Member = {
    firstName: 'Jan',
    lastName: 'Kowalski',
    role: 'Frontend Developer',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com'
};

export default function MembersSection() {
    return (
        <section className="about-members-section">
            <h2 className="about-section-title">Kadra</h2>

            <MemberCard member={exampleMember} />
        </section>
    );
}