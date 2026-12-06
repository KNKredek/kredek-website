import './about-us.scss';
import MembersSection from "./Sections/MembersSection.tsx";
import ContactSection from "./Sections/ContactSection.tsx";

export default function AboutUs() {
  return (
      <div className="about-us-page">
        <MembersSection />
        <ContactSection />
      </div>
  );
}