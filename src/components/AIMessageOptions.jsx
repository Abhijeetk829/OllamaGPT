import CopyText from "./CopyMessage.jsx"
import ReadAloud from "./ReadAloud.jsx"

export default function AiMessageOptions() {

    return(
        <div className="messageOptions">
            <CopyText/>
            <ReadAloud/>
        </div>
    )
}