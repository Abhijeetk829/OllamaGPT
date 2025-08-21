import FileUpload from "./FileUpload.jsx"
import VoiceInput from "./VoiceInput.jsx"
import ChatButton from "./ChatButton.jsx"

export default function InterfaceButtons() {

    return (
        <>
            <div className="interfaceButtons">
                <FileUpload></FileUpload>
                <div className="rightButtons">
                    <VoiceInput></VoiceInput>
                    <ChatButton></ChatButton>
                </div>
            </div>
        </>
    )
}