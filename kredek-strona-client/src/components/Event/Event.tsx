import Button from "../Button/Button"
import { type EventType } from "./event.types"
import "./event.scss"
import type { CSSProperties } from "react"

export interface EventProps {
    event: EventType
}

export default function Event({event}: EventProps){
    return (
        <div className={`event event-${event.variant}`} style={{"--event-font": `var(--${event.variant}-font)`, "--event-color": `var(--${event.variant})`} as CSSProperties}>
            <h2 className="event-title">
                {event.title}
            </h2>
            <p className="event-description">
                {event.description}
            </p>
            <div className="tags">
            {
                event.tags.map(tag => (
                    <div className="tag">
                        <div className="tag-icon">
                            <tag.icon/>
                        </div>
                        <p className="tag-text">
                            {tag.title}
                        </p>
                    </div>
                ))
            }
            </div>
                <div className="button-container">
                    <Button variant={event.variant} link={event.learnMoreUrl}>Dowiedz się więcej</Button>
                    {event.signUrl && <Button variant={event.variant} link={event.signUrl}>Zapisz się na kurs</Button>}
                </div>
            </div>
    )
}

