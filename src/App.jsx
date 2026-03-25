import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { MessageCircle, Heart } from "lucide-react";

/* ------------------ Product Card ------------------ */
function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition">

      {/* Top */}
      <div className="flex justify-between items-center mb-3">
        <span className="text-xs font-semibold text-yellow-700">SALE</span>
        <Heart className="text-yellow-700 cursor-pointer" size={18} />
      </div>

      {/* Image */}
      <div className="flex justify-center items-center h-40 mb-4">
        <img
          src={product.image}
          alt={product.name}
          className="h-full object-contain"
        />
      </div>

      {/* Info */}
      <div className="text-sm font-medium text-gray-800 line-clamp-2">
        {product.name}
      </div>

      <div className="text-gray-600 mt-1">
        From <span className="font-semibold">{product.price}</span>
      </div>
    </div>
  );
}

/* ------------------ Dummy Products ------------------ */
const products = [
  {
    id: 1,
    name: "Vintage Emerald Shape Trilogy Ring",
    price: "£815",
    image: "https://via.placeholder.com/200?text=Ring+1",
  },
  {
    id: 2,
    name: "Vintage Marquise Shape Trilogy Ring",
    price: "£815",
    image: "https://via.placeholder.com/200?text=Ring+2",
  },
  {
    id: 3,
    name: "Vintage Oval Shape Trilogy Ring",
    price: "£815",
    image: "https://via.placeholder.com/200?text=Ring+3",
  },
];

/* ------------------ Main Component ------------------ */
export default function ChatHome() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = { type: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    console.log(messages);
    setInput("");
    setLoading(true);

    try {
      // Simulate API
      await axios.get("https://jsonplaceholder.typicode.com/posts/1");

      if (input.toLowerCase().includes("ring")) {
        setMessages((prev) => [
          ...prev,
          {
            type: "products",
            items: products,
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            type: "bot",
            text: "Try searching for rings 💍",
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        { type: "bot", text: "Something went wrong 😅" },
      ]);
    }

    setLoading(false);
  };

  /* Auto Scroll */
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  return (
    <div className="h-screen bg-[#f7f7f8] flex flex-col">

      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4">
        <div className="font-semibold text-gray-800">
          Navgpt ▼
        </div>

        <div className="text-gray-600 font-medium">
          AI Jewellery Adviser
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">

          {messages.map((msg, i) => {
            if (msg.type === "user") {
              return (
                <div key={i} className="flex justify-end">
                  <div className="bg-black text-white px-4 py-2 rounded-2xl text-sm max-w-md">
                    {msg.text}
                  </div>
                </div>
              );
            }

            if (msg.type === "bot") {
              return (
                <div key={i} className="flex justify-start">
                  <div className="bg-white border px-4 py-2 rounded-2xl text-sm max-w-md">
                    {msg.text}
                  </div>
                </div>
              );
            }

            if (msg.type === "products") {
              return (
                <div
                  key={i}
                  className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
                >
                  {msg.items.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              );
            }
          })}

          {loading && (
            <div className="flex justify-start">
              <div className="bg-white border px-4 py-2 rounded-2xl text-sm">
                Typing...
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>
      </div>

      {/* Input */}
      <div className=" bg-[#f7f7f8] py-4">
        <div className="max-w-3xl mx-auto px-4">
          <div className="flex items-center bg-white border border-gray-300 rounded-full px-4 py-3 shadow-sm">

            <input
              type="text"
              placeholder="Ask anything..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              className="flex-1 outline-none text-sm bg-transparent"
            />

            <button
              onClick={handleSend}
              className="bg-black text-white p-2 rounded-full hover:scale-105 transition"
            >
              <MessageCircle size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}