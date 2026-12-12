import { members } from '../Data/members';
import MembersGrid from "../Components/MembersGrid/MembersGrid.tsx";

export default function MembersSection() {
    return (
        <section className="about-members-section">
            <h2 className="about-section-title">Kadra</h2>

            <MembersGrid members={members} />
        </section>
    );
}