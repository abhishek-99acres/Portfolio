import React, { useState, useEffect, useRef } from "react";
import { X, Send, MessageCircle } from "lucide-react";

// const Chatbot = () => {
//   const [isChatOpen, setIsChatOpen] = useState(false);
//   const [chatMessages, setChatMessages] = useState([
//     {
//       type: "bot",
//       text: "Hi! I'm the portfolio assistant. How can I help you today?",
//     },
//   ]);
//   const [chatInput, setChatInput] = useState("");
//   const chatEndRef = useRef(null);

//   useEffect(() => {
//     chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [chatMessages]);

//   const handleSendMessage = async () => {
//     if (chatInput.trim()) {
//       setChatMessages([...chatMessages, { type: "user", text: chatInput }]);
//       const userMessage = chatInput;
//       setChatInput("");

//       // TODO: Replace with your backend API call
//       // Example:
//       // const response = await fetch('YOUR_BACKEND_URL/chat', {
//       //   method: 'POST',
//       //   headers: { 'Content-Type': 'application/json' },
//       //   body: JSON.stringify({ message: userMessage })
//       // });
//       // const data = await response.json();
//       // setChatMessages(prev => [...prev, { type: 'bot', text: data.response }]);

//       setTimeout(() => {
//         setChatMessages((prev) => [
//           ...prev,
//           {
//             type: "bot",
//             text: "Thanks for your message! This chatbot will be connected to the backend soon.",
//           },
//         ]);
//       }, 1000);
//     }
//   };

//   return (
//     <div className="fixed bottom-6 right-6 z-50">
//       {isChatOpen && (
//         <div className="mb-4 w-80 bg-slate-800 rounded-2xl shadow-2xl overflow-hidden">
//           <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-4 flex justify-between items-center">
//             <h3 className="text-white font-bold">Chat Assistant</h3>
//             <button
//               onClick={() => setIsChatOpen(false)}
//               className="text-white hover:text-gray-200"
//             >
//               <X size={20} />
//             </button>
//           </div>
//           <div className="h-96 overflow-y-auto p-4 space-y-4">
//             {chatMessages.map((msg, idx) => (
//               <div
//                 key={idx}
//                 className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}
//               >
//                 <div
//                   className={`max-w-xs px-4 py-2 rounded-2xl ${
//                     msg.type === "user"
//                       ? "bg-purple-500 text-white"
//                       : "bg-slate-700 text-gray-300"
//                   }`}
//                 >
//                   {msg.text}
//                 </div>
//               </div>
//             ))}
//             <div ref={chatEndRef} />
//           </div>
//           <div className="p-4 border-t border-slate-700">
//             <div className="flex space-x-2">
//               <input
//                 type="text"
//                 value={chatInput}
//                 onChange={(e) => setChatInput(e.target.value)}
//                 onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
//                 placeholder="Type a message..."
//                 className="flex-1 px-4 py-2 bg-slate-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
//               />
//               <button
//                 onClick={handleSendMessage}
//                 className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all"
//               >
//                 <Send size={20} />
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//       <button
//         onClick={() => setIsChatOpen(!isChatOpen)}
//         className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-4 rounded-full shadow-2xl hover:from-purple-600 hover:to-pink-600 transition-all hover:scale-110"
//       >
//         <MessageCircle size={24} />
//       </button>
//     </div>
//   );
// };

const Chatbot = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    {
      type: "bot",
      text: "Hi! I'm Abhishek's portfolio assistant. How can I help you today?",
    },
  ]);
  const [chatInput, setChatInput] = useState("");
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  const handleSendMessage = async () => {
    if (chatInput.trim()) {
      setChatMessages([...chatMessages, { type: "user", text: chatInput }]);
      const userMessage = chatInput;
      setChatInput("");

      // TODO: Replace with your backend API call
      setTimeout(() => {
        setChatMessages((prev) => [
          ...prev,
          {
            type: "bot",
            text: "Thanks for your message! This chatbot will be connected to the backend soon. Meanwhile, feel free to explore the portfolio or contact me directly!",
          },
        ]);
      }, 1000);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isChatOpen && (
        <div className="mb-4 w-80 bg-slate-800 rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-4 flex justify-between items-center">
            <h3 className="text-white font-bold">Chat Assistant</h3>
            <button
              onClick={() => setIsChatOpen(false)}
              className="text-white hover:text-gray-200"
            >
              <X size={20} />
            </button>
          </div>
          <div className="h-96 overflow-y-auto p-4 space-y-4">
            {chatMessages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-xs px-4 py-2 rounded-2xl ${
                    msg.type === "user"
                      ? "bg-purple-500 text-white"
                      : "bg-slate-700 text-gray-300"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>
          <div className="p-4 border-t border-slate-700">
            <div className="flex space-x-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                placeholder="Type a message..."
                className="flex-1 px-4 py-2 bg-slate-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
              />
              <button
                onClick={handleSendMessage}
                className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all"
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>
      )}
      <button
        onClick={() => setIsChatOpen(!isChatOpen)}
        className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-4 rounded-full shadow-2xl hover:from-purple-600 hover:to-pink-600 transition-all hover:scale-110"
      >
        <MessageCircle size={24} />
      </button>
    </div>
  );
};

export default Chatbot;
