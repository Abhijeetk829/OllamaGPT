import MessageInput from "./MessageInput"
import InterfaceButtons from "./InterfaceButtons"

export default function AiChatInterface() {

    return (
        <div className="messageBox">
            <MessageInput></MessageInput>
            <InterfaceButtons></InterfaceButtons>
        </div>
    )
}