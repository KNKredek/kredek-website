import "./events.scss"
import Event from "../../components/Event/Event";
import { events } from "./events.data";

export default function Events(){
    return (
        <div className="container">
            <div className="section events">
                <div className="events-inner">
                    <h2 className="events-title">
                        NASZE WYDARZENIA
                    </h2>
                    <p>
                        Tutaj znajdziesz nasze wydarzenia oraz takie przy, których aktywnie pracujemy.
                    </p>
                    {events.map(event => (<Event event={event}/>))}
                </div>
            </div>
        </div>
    )
}
