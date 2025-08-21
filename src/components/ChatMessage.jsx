import AiMessage from "./AiMessage"
import UserMessage from "./UserMessage"

export default function ChatMessage() {

    const chat = [
        {
            type: "user",
            message: "Hi there. Hi there, How are you?, Hi there, How are you?",
            id: "121212"
        },
        {
            type: "system",
            message: "Hi there, How are you?",
            id: "2313"
        }
    ]

    const Messages = chat.map( e => {
        if (e.type == "user") {
            return (<UserMessage message={e.message} />)
        }   else    {
            return (<AiMessage message={e.message} />)
        }
    })

    return (
        <>
            <div className="chatBox">
                {Messages}
            </div>
        </>
    )
}