
import Event from "../../../components/Event/Event"
import { events } from "../../Events/events.data"
import { Link } from "react-router"
export default function CurrentCourse(){
    return (
        <div id="currentCourse" className="section current-course">
            <div className="current-course-inner">
                <h2 className="current-course-title">
                    AKTUALNY KURS
                </h2>
                <p>
                    Co semestr prowadzimy co najmniej jeden kurs. To jest nasz aktualny!
                </p>
                <Event event={events[1]}/>
                <p>Chcesz więcej?</p>
                <Link to={"events"}>Sprawdź wydarzenia!</Link>
            </div>
        </div>
    )
}