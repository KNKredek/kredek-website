import type { EventType } from "../../components/Event/event.types";
import MondaysInItLogo from "../../assets/mondays-in-it-logo.svg";
import { Pen, Atom, Server, Database, EggCrack, Share2, Pizza, Bot, GraduationCap, CodeXml, Gamepad2, FolderGit2, TrendingUp } from "lucide-react";

export const events: EventType[] = [
    {
        variant: "mondays-in-it",
        title: <img src={MondaysInItLogo} alt="" />,
        description: "Zapraszamy na cykl bezpłatnych warsztatów poświęconych programowaniu oraz pozyskiwaniu praktycznych umiejętności z zakresu różnych technologii frontendowych, backendowych jak i użycia AI. Spotkania odbywają się w każdy poniedziałek w godzinach 18:00–20:00 i są otwarte dla wszystkich, którzy chcą rozwijać swoje kompetencje pod okiem doświadczonych programistów oraz ekspertów z branży IT.",
        tags: [
            {
                icon: Share2,
                title: "Networking",
            },
            {
                icon: Pizza,
                title: "Darmowa pizza!",
            },
            {
                icon: Bot,
                title: "Sztuaczna inteligencja",
            },
            {
                icon: GraduationCap,
                title: "Dużo wiedzy od ekspertów",
            },
        ],
        learnMoreUrl:"https://mondaysinit.pl/",
    },
    {
        variant: "init",
        title: "INIT",
        description: `Init to kurs odbywający się w semestrze zimowym. Trwa on 7 tygodnii, w którym 
                        poznasz głównie podstawy C# oraz pryncypia obiektowości, dodatkowo poznasz narzędzie git
                        oraz zrozumiesz czym on różni sie od githuba lub gitlaba. Na ostatnich zajęciach przed finałem
                        zostaną przedstawione podstawy Unity, w którym wykorzystuje się C#. W trakcie kursu rozwiniesz
                        swój projekty, który jest wymagany do zaliczenia kursu. Kurs jest przeznaczony dla osób, które chcą
                        wgryźć się w programowanie, sprawdzić swoją wiedzą lub ją uszeregować. Jest to idealny kurs, dla osób
                        które chciałby zacząć programować gry w Unity bądź Godot.`,
        tags: [
            {
                icon: CodeXml,
                title: "Podstawy C#",
            },
            {
                icon: Gamepad2,
                title: "Unity",
            },
            {
                icon: FolderGit2,
                title: "Git i Github",
            },
            {
                icon: TrendingUp,
                title: "Dla początkujących",
            },
        ],
        learnMoreUrl:"init",
    },
    {
        variant: "cpc",
        title: "CPC",
        description: `CPC to kurs odbywający się w semestrze letnim. Trwa on 7 tygodnii, w którym
                        nauczysz się tworzyć aplikację FullStack czyli fronted (React), backend (ASP.NET Core)
                        oraz baza danych (PostgreSQL), dodatkowo poznasz narzędzie git oraz zrozumiesz czym on
                        różni sie od githuba lub gitlaba. W trakcie kursu rozwieniesz swoją aplikację, która
                        jest wymaga do zaliczenia kursu. Kurs jest przeznaczony dla osób, które miały wcześniej
                        styczność z programowaniem.
                        `,
        tags: [
            {
                icon: Atom,
                title: "React",
            },
            {
                icon: Server,
                title: "C# ASP.NET Core",
            },
            {
                icon: Database,
                title: "Baza danych PostgreSQL",
            },
            {
                icon: EggCrack,
                title: "Dla zaawansowanych",
            },
        ],
        learnMoreUrl:"cpc",
    }
]