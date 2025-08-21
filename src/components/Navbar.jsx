import AiModelselector from "./AiModelSelector"
import HistoryIcon from "./HistoryMenu"
import TemporaryChatIcon from "./TemporaryChat"

export default function Navbar() {

    return (
        <div className="navbar">
            <HistoryIcon/>
            <AiModelselector/>
            <TemporaryChatIcon/>
        </div> 
    )
}