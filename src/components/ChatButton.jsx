import sendButton from '../assets/send-icon.svg';
import stopButton from '../assets/stop-icon.svg';

export default function ChatButton({type}) {
    
    const Button = (type == "stop")?stopButton:sendButton;
    return (
        <>
            <img src={Button} alt="chatButton" className='icon' />
        </>
    )
}