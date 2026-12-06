import Facebook from '@/assets/facebook.svg';
import Linkedin from '@/assets/linkedin.svg';
import Github from '@/assets/github.svg';
import CrayonHead from '@/assets/crayon_head_variables.svg?react';
//import Button from '../../../components/Button/Button';
import { Mail } from 'lucide-react';

import '@/components/Button/button.scss';
import './contact-section.scss';

export default function ContactSection() {
    return (
        <section className="about-contact-section">
            <h2 className="about-section-title">Kontakt</h2>

            <div className="contact-grid">
                <div className="contact-left">
                    <h3>Napisz do nas</h3>

                    <p>
                        Masz pytania dotyczące działalności naszego koła,
                        organizowanych kursów lub współpracy?
                        Skontaktuj się z nami!
                    </p>

                    <a className="contact-email" href="mailto:knkredek@gmail.com">
                        <Mail />
                        knkredek@gmail.com
                    </a>
                </div>
                <div className="contact-right">
                    <div className="contact-socials">
                        <h3>Sprawdź nasze sociale</h3>

                        <div className="contact-social-links">
                            <a
                                href="https://www.facebook.com/KNKredek/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Facebook"
                            >
                                <img src={Facebook} alt="" />
                            </a>

                            <a
                                href="https://www.linkedin.com/company/kn-kredek/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedInn"
                            >
                                <img src={Linkedin} alt="" />
                            </a>

                            <a
                                href="https://github.com/KNKredek"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Github"
                            >
                                <img src={Github} alt="" />
                            </a>
                        </div>
                    </div>

                    {/* Wersja domyślna
                    <div className="contact-join">
                        <h3>Dołącz do nas!</h3>

                        <Button
                            variant="crayon"
                            className="contact-join-button"
                            link=''
                        >
                            Dołącz do nas
                        </Button>
                    </div>
                    */}
                </div>
            </div>

            {/* Proponowana przeze mnie wersja */}

            <div className="contact-join-banner">
                <div className="contact-join-content">
                    <h3>Dołącz do nas!</h3>

                    <p>
                        Twórz projekty, zdobywaj doświadczenie
                        i rozwijaj się razem z Kredkiem.
                    </p>
                </div>

                <button
                    type="button"
                    className="button variant-crayon contact-join-button"
                >
                    <span className="button-text">
                        Dołącz do nas
                    </span>

                    <CrayonHead />
                </button>
            </div>
        </section>
    );
}