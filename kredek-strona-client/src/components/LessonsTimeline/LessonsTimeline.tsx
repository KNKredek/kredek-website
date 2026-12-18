import "./lessons-timeline.scss"
import type { Lesson } from "./lessonsTimeline.types"

interface LessonsTimelineProps {
    data: Lesson[];
}

export default function LessonsTimeline({data}: LessonsTimelineProps){

    function Cell(lesson: Lesson){
        return (
            <div className="lesson">
                <h3><div className="circle"/>{lesson.title}</h3>
                <p className="description">{lesson.description.map((d) => <li>{d}</li>)}</p>
            </div>
        )
    }

    return (
        <div className="timeline">
            {data.map((d) => (Cell(d)))}
        </div>
    )
}
