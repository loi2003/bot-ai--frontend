
// import { useState, useRef } from 'react'
// export default function App() {
//     const sessionId = useRef("sess-" + Math.random().toString(36).substring(2, 9)).current;

//   const [isOpen, setIsOpen] = useState(false);
//   const[messages, setMessages] = useState([
//     { text: "Dạ em chào anh/chị, em là trợ lý ảo của ngân hàng. Em có thể giúp gì cho anh/chị ạ?", isBot: true }
//   ]);
//   const[input, setInput] = useState('');
//   const [isTyping, setIsTyping] = useState(false);

//   const sendMessage = async () => {
//     if (!input.trim()) return;

//     // Thêm tin nhắn user vào màn hình
//     const userMessage = { text: input, isBot: false };
//     setMessages(prev => [...prev, userMessage]);
//     setInput('');
//     setIsTyping(true);

//     try {
//       // Gọi lên Backend (Python)
//        const response = await fetch("http://localhost:8000/api/chat", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ 
//           session_id: sessionId,    // Đã thêm dòng này
//           message: userMessage.text 
//         })
//       });
      
//       const data = await response.json();
      
//       // Thêm câu trả lời của Bot vào màn hình
//       setMessages(prev =>[...prev, { text: data.reply, isBot: true }]);
//     } catch (error) {
//       setMessages(prev => [...prev, { text: "Xin lỗi, hệ thống đang bận.", isBot: true }]);
//     } finally {
//       setIsTyping(false);
//     }
//   };

//   return (
//     <div className="fixed bottom-5 right-5 z-50 font-sans">
//       {/* Nút bấm mở Chat */}
//       {!isOpen && (
//         <button 
//           onClick={() => setIsOpen(true)}
//           className="bg-bankBlue text-white p-4 rounded-full shadow-lg hover:bg-blue-800 transition transform hover:scale-110"
//         >
//           💬 Chat cùng AI
//         </button>
//       )}

//       {/* Khung Chat */}
//       {isOpen && (
//         <div className="w-80 h-96 bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-200">
          
//           {/* Header */}
//           <div className="bg-bankBlue text-white p-4 flex justify-between items-center">
//             <div>
//               <h3 className="font-bold">Trợ lý ảo AI Bank</h3>
//               <p className="text-xs text-green-300">● Đang hoạt động</p>
//             </div>
//             <button onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-white">
//               ✖
//             </button>
//           </div>

//           {/* Vùng chứa tin nhắn */}
//           <div className="flex-1 p-4 overflow-y-auto bg-gray-50 flex flex-col space-y-3">
//             {messages.map((msg, index) => (
//               <div key={index} className={`max-w-[80%] p-3 rounded-xl text-sm ${msg.isBot ? "bg-white text-gray-800 border self-start rounded-tl-none" : "bg-bankBlue text-white self-end rounded-tr-none"}`}>
//                 {msg.text}
//               </div>
//             ))}
            
//             {/* Hiệu ứng gõ chữ */}
//             {isTyping && (
//               <div className="bg-white border text-gray-400 p-3 rounded-xl rounded-tl-none self-start text-xs flex space-x-1">
//                 <span className="animate-bounce">●</span>
//                 <span className="animate-bounce delay-100">●</span>
//                 <span className="animate-bounce delay-200">●</span>
//               </div>
//             )}
//           </div>

//           {/* Vùng nhập text */}
//           <div className="p-3 bg-white border-t flex items-center gap-2">
//             <input 
//               type="text" 
//               value={input}
//               onChange={(e) => setInput(e.target.value)}
//               onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
//               placeholder="Nhập câu hỏi..." 
//               className="flex-1 p-2 bg-gray-100 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-bankBlue"
//             />
//             <button onClick={sendMessage} className="bg-bankBlue text-white p-2 rounded-lg hover:bg-blue-800">
//               ➤
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }
import { useState, useRef } from 'react';

export default function App() {
  // Tạo ID ngẫu nhiên cho mỗi phiên chat để backend phân biệt người dùng
  const sessionId = useRef("sess-" + Math.random().toString(36).substring(2, 9)).current;

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Dạ em chào anh/chị, em là trợ lý ảo của ngân hàng. Em có thể giúp gì cho anh/chị ạ?", isBot: true }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    // Thêm tin nhắn user vào màn hình
    const userMessage = { text: input, isBot: false };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      // Gọi Backend (Không còn tốn tiền API nữa)
      const response = await fetch("http://127.0.0.1:8000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          session_id: sessionId,
          message: userMessage.text 
        })
      });
      
      const data = await response.json();
      
      // Thêm câu trả lời của Bot vào màn hình
      setMessages(prev => [...prev, { text: data.reply, isBot: true }]);
    } catch (error) {
      setMessages(prev => [...prev, { text: "Dạ xin lỗi, em đang mất kết nối với máy chủ AI cục bộ.", isBot: true }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 font-sans">
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-800 transition transform hover:scale-110"
        >
          💬 Chat cùng AI
        </button>
      )}

      {isOpen && (
        <div className="w-80 h-96 bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-200">
          <div className="bg-blue-600 text-white p-4 flex justify-between items-center">
            <div>
              <h3 className="font-bold">Trợ lý ảo AI Bank</h3>
              <p className="text-xs text-green-300">● Đang hoạt động (Local RAG)</p>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-white">
              ✖
            </button>
          </div>

          <div className="flex-1 p-4 overflow-y-auto bg-gray-50 flex flex-col space-y-3">
            {messages.map((msg, index) => (
              <div key={index} className={`max-w-[80%] p-3 rounded-xl text-sm ${msg.isBot ? "bg-white text-gray-800 border self-start rounded-tl-none" : "bg-blue-600 text-white self-end rounded-tr-none"}`}>
                {msg.text}
              </div>
            ))}
            
            {isTyping && (
              <div className="bg-white border text-gray-400 p-3 rounded-xl rounded-tl-none self-start text-xs flex space-x-1">
                <span className="animate-bounce">●</span>
                <span className="animate-bounce delay-100">●</span>
                <span className="animate-bounce delay-200">●</span>
              </div>
            )}
          </div>

          <div className="p-3 bg-white border-t flex items-center gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Nhập câu hỏi..." 
              className="flex-1 p-2 bg-gray-100 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-blue-600"
            />
            <button onClick={sendMessage} className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-800">
              ➤
            </button>
          </div>
        </div>
      )}
    </div>
  );
}