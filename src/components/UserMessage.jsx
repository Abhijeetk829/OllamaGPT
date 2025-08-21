export default function UserMessage({message}) {

    return (
        <>
            <div className="message" style={{justifyContent: "flex-end", padding: "0 1.5rem 0 2.5rem"}}>
                <p className={"user-message"}>{message}</p>
            </div>
        </>
    )
}