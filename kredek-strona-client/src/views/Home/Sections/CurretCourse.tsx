
import Event from "../../../components/Event/Event"
import { Pen } from "lucide-react"
import type { EventType } from "../../../components/Event/event.types"
export default function CurrentCourse(){
    return (
        <div id="currentCourse" className="section current-course">
            <div className="current-course-inner">
                <h2 className="current-course-title">
                    AKTUALNY KURS
                </h2>
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                </p>
                <Event event={event}/>
                <p>Chcesz więcej?</p>
                <a>Sprawdź archiwum!</a>
            </div>
        </div>
    )
}
const event: EventType= {
    variant: "init",
    title: "INIT - 2026",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    tags: [
        {
            icon: Pen,
            title: "1",
        },
        {
            icon: Pen,
            title: "2",
        },
        {
            icon: Pen,
            title: "3",
        },
        {
            icon: Pen,
            title: "4",
        },
    ],
    learnMoreUrl:"",
    signUrl: "x",
}