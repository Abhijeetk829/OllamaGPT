import AiMessageOptions from "./AIMessageOptions.jsx"

export default function AiMessage({message}) {

    return (
        <>
            <div className="message" style={{justifyContent: "flex-start", padding: "0 2.5rem 0 1.5rem"}}>
                <p className={"system-message"}>{message}</p>
                <AiMessageOptions></AiMessageOptions>
            </div>
        </>
    )
}