import "./init.scss"
import LessonsTimeline from "../../../components/LessonsTimeline/LessonsTimeline"
import { type Lesson } from "../../../components/LessonsTimeline/lessonsTimeline.types"

export default function Init(){
    return (
        <div className="init">
            <div className="upper">
                <div className="init-info">
                    <div className="init-title">INIT</div>
                    <p className="description">
                        Init to kurs odbywający się w semestrze zimowym. Trwa on 7 tygodnii, w którym 
                        poznasz głównie podstawy C# oraz pryncypia obiektowości, dodatkowo poznasz narzędzie git
                        oraz zrozumiesz czym on różni sie od githuba lub gitlaba. Na ostatnich zajęciach przed finałem
                        zostaną przedstawione podstawy Unity, w którym wykorzystuje się C#. W trakcie kursu rozwiniesz
                        swój projekty, który jest wymagany do zaliczenia kursu. Kurs jest przeznaczony dla osób, które chcą
                        wgryźć się w programowanie, sprawdzić swoją wiedzą lub ją uszeregować. Jest to idealny kurs, dla osób
                        które chciałby zacząć programować gry w Unity bądź Godot. 
                    </p>
                </div>
                <div className="triangle-container">
                    <div className="triangle-1"/>
                    <div className="triangle-2"/>
                </div>
            </div>
            <div className="lower">
                <div className="agenda">
                    <h2>AGENDA WYDARZENIA</h2>
                    <LessonsTimeline data={data}/>
                </div>
                <div className="gallery">
                    <h2>GALERIA</h2>
                    <div className="gallery-grid">
                        
                    </div>
                </div>
            </div>
        </div>
    )
}


const data: Lesson[] = [
    {
        num: 1,
        title: "Zajęcia zapoznawcze + Git",
        description: ["Czym jest git?"," Po co wersjonować?","Stany repozytorium", "Histora projektu w Git", "Najważniejsze komendy", "Git a Github", ".gitignore", "Github Desktop"]
    },
    {
        num: 2,
        title: "C# i zderzenie z obiektowością",
        description: ["Struktura programu i składnia", "Zmienne i typy danych", "Klasa", "Obiekt", "Metody"]
    },
    {
        num: 3,
        title: "Własne klasy i obiekty",
        description: ["Konstruktory oraz tworzenie obiektów","Hermetyzacja","Pola i metody statyczne"]
    },
    {
        num: 4,
        title: "Dziedziczenie i Polimorfizm",
        description: ["Dziedziczenie", "Polimorfizm", "Klasy abstrakcyjne", "Interfejsy", "Liczby pseudolosowe"]
    },
    {
        num: 5,
        title: "Kolekcje i Wyjątki",
        description: ["Czym jest Kolekcja?", "Wyjątki", "Operatory", "Wzorce projektowe"]
    },
    {
        num: 6,
        title: "Zastosowanie obiektowości (Unity) TK Games",
        description: ["Podstawy Unity", "Podstawowe poruszanie się po silniku", "Start, Update, SerializeField etc.", "Detekcja kolizji"]
    },
    {
        num: 7,
        title: "Wielki finał",
        description: ["Stacjonarnie na terenie PWr", "Prezentacja projektów końcowych", "Rozdanie nagród oraz certyfikatów", "Integracja do później godziny"]
    },
]