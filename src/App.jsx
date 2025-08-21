import React, { useState } from "react";
import ChatMessage from "./components/ChatMessage.jsx";
import AiChatInterface from "./components/AiChatInterface.jsx";
import Navbar from "./components/Navbar.jsx";

export default function AiAssistant() {
  
  const [AiModel, setAiModel] = useState();

  return (
      <>
          <div>
          <Navbar/>
          <ChatMessage/>
          </div>
          <AiChatInterface/>
      </>
  )
}