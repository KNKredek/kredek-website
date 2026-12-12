import type { EventType } from "../../components/Event/event.types"
import "./events.scss"
import MondaysInItLogo from "../../assets/mondays-in-it-logo.svg";
import { Pen } from "lucide-react";
import Event from "../../components/Event/Event";

export default function Events(){
    return (
        <div className="container">
            <div className="section events">
                <div className="events-inner">
                    <h2 className="events-title">
                        NASZE WYDARZENIA
                    </h2>
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                    </p>
                    {events.map(event => (<Event event={event}/>))}
                </div>
            </div>
        </div>
    )
}

const events: EventType[] = [
    {
        variant: "mondays-in-it",
        title: <img src={MondaysInItLogo} alt="" />,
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
    },
    {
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
    },
    {
        variant: "cpc",
        title: "CPC - 2026",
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
]