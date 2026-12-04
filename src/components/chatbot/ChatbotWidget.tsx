import React, { useMemo, useState, useRef, useEffect } from "react";
import { MessageCircle, X, Truck, Sparkles, Ticket, HelpCircle, Send } from "lucide-react";
import { chatTopics, quickReplies } from "../../data/chatbot";

interface Message {
  id: string;
  from: "bot" | "user";
  text: string;
  timestamp?: Date;
}

const initialMessages: Message[] = [
  {
    id: "welcome",
    from: "bot",
    text: "Halo! Saya Biblio Assistant. Pilih topik atau ajukan pertanyaan seputar pesanan dan kurasi buku.",
    timestamp: new Date()
  }
];

// Gemini API Configuration
const GEMINI_API_KEY = import.meta.env.PUBLIC_GEMINI_API_KEY || "";
const GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent";

const ChatbotWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [activeTopic, setActiveTopic] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll ke pesan terbaru
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Focus input saat panel dibuka
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 200);
    }
  }, [isOpen]);

  const toggleOpen = () => setIsOpen((prev) => !prev);

  const addMessage = (payload: Message) => {
    setMessages((prev) => [...prev, payload]);
  };

  // Fungsi untuk memanggil Gemini API
  const callGeminiAPI = async (userMessage: string): Promise<string> => {
    if (!GEMINI_API_KEY) {
      return "Maaf, sistem AI sedang tidak tersedia. Silakan hubungi customer service kami untuk bantuan lebih lanjut.";
    }

    try {
      const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: `Kamu adalah Biblio Assistant, asisten virtual dari toko buku online Biblio. 
              Tugasmu membantu pelanggan dengan informasi tentang:
              - Pelacakan pesanan dan pengiriman
              - Rekomendasi buku berdasarkan preferensi
              - Program membership dan promo
              - Pertanyaan umum seputar layanan Biblio
              
              Berikan jawaban yang ramah, informatif, dan profesional dalam Bahasa Indonesia.
              Jika pertanyaan di luar konteks toko buku, arahkan untuk menghubungi customer service.
              
              Pertanyaan pelanggan: ${userMessage}`
            }]
          }],
          generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 1024,
          },
        }),
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
      }

      const data = await response.json();
      const botReply = data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "Maaf, saya tidak dapat memproses pertanyaan Anda saat ini.";

      return botReply;
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "Maaf, terjadi kesalahan saat memproses permintaan Anda. Silakan coba lagi atau hubungi customer service kami.";
    }
  };

  const handleTopicSelect = async (topicId: string) => {
    const topic = chatTopics.find((item) => item.id === topicId);
    if (!topic) return;

    setActiveTopic(topicId);
    const userMsg: Message = {
      id: `user-${Date.now()}`,
      from: "user",
      text: topic.prompt,
      timestamp: new Date()
    };
    addMessage(userMsg);

    setIsLoading(true);
    const botResponse = await callGeminiAPI(topic.prompt);
    setIsLoading(false);

    addMessage({
      id: `bot-${Date.now()}`,
      from: "bot",
      text: botResponse,
      timestamp: new Date()
    });
  };

  const handleQuickReply = async (replyId: string) => {
    const reply = quickReplies.find((item) => item.id === replyId);
    if (!reply) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      from: "user",
      text: reply.label,
      timestamp: new Date()
    };
    addMessage(userMsg);

    setIsLoading(true);
    const botResponse = await callGeminiAPI(reply.label);
    setIsLoading(false);

    addMessage({
      id: `bot-${Date.now()}`,
      from: "bot",
      text: botResponse,
      timestamp: new Date()
    });
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedInput = inputValue.trim();
    if (!trimmedInput || isLoading) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      from: "user",
      text: trimmedInput,
      timestamp: new Date()
    };
    addMessage(userMsg);
    setInputValue("");

    setIsLoading(true);
    const botResponse = await callGeminiAPI(trimmedInput);
    setIsLoading(false);

    addMessage({
      id: `bot-${Date.now()}`,
      from: "bot",
      text: botResponse,
      timestamp: new Date()
    });
  };

  const widgetId = useMemo(() => "biblio-chatbot", []);

  return (
    <div className="chatbot" data-open={isOpen}>
      <button
        type="button"
        className="chatbot__toggle"
        aria-controls={widgetId}
        aria-expanded={isOpen}
        onClick={toggleOpen}
        title={isOpen ? "Tutup Biblio Assistant" : "Buka Biblio Assistant"}
      >
        <span className="chatbot__toggle__icon" aria-hidden="true">
          <MessageCircle size={22} strokeWidth={2} />
        </span>
        <span className="visually-hidden">
          {isOpen ? "Tutup Biblio Assistant" : "Buka Biblio Assistant"}
        </span>
      </button>

      <aside
        id={widgetId}
        className="chatbot__panel surface"
        role="dialog"
        aria-label="Biblio Assistant"
        aria-modal="false"
      >
        <header className="chatbot__header">
          <div className="chatbot__header-content">
            <h2>Biblio Assistant</h2>
            <p>Pilih kebutuhanmu, kami bantu arahkan solusi tercepat.</p>
          </div>
          <button type="button" onClick={toggleOpen} aria-label="Tutup chatbot" className="chatbot__close">
            <X size={18} strokeWidth={2.5} />
          </button>
        </header>

        <div className="chatbot__body">
          <section className="chatbot__topics" aria-label="Topik bantuan">
            <div className="chatbot__topics-header">
              <h3>Topik populer</h3>
              <p>Pilih topik untuk bantuan cepat</p>
            </div>
            <ul className="chatbot__topics-list" role="list">
              {chatTopics.map((topic) => (
                <li key={topic.id}>
                  <button
                    type="button"
                    onClick={() => handleTopicSelect(topic.id)}
                    aria-pressed={activeTopic === topic.id}
                    className="chatbot__topic-pill"
                    disabled={isLoading}
                  >
                    <span aria-hidden="true" className="chatbot__topic-badge">
                      {topic.icon === "track" && <Truck size={16} strokeWidth={2} />}
                      {topic.icon === "spark" && <Sparkles size={16} strokeWidth={2} />}
                      {topic.icon === "membership" && <Ticket size={16} strokeWidth={2} />}
                      {topic.icon === "support" && <HelpCircle size={16} strokeWidth={2} />}
                    </span>
                    <span>{topic.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>

          <section className="chatbot__messages" aria-label="Riwayat percakapan" role="log">
            {messages.map((message, index) => (
              <div key={message.id} className={`chatbot__message chatbot__message--${message.from}`}>
                <p>{message.text}</p>
                {message.timestamp && (
                  <time className="chatbot__message-time">
                    {message.timestamp.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                  </time>
                )}
              </div>
            ))}
            {isLoading && (
              <div className="chatbot__message chatbot__message--bot chatbot__message--loading">
                <div className="chatbot__typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            )}

            {/* Quick replies inside chat area - follows scroll */}
            {messages.length > 1 && !isLoading && (
              <div className="chatbot__quick-replies-inline" aria-label="Pertanyaan cepat">
                <p className="chatbot__quick-replies-title">Pertanyaan populer:</p>
                <div className="chatbot__quick-replies-buttons">
                  {quickReplies.map((reply) => (
                    <button
                      key={reply.id}
                      type="button"
                      onClick={() => handleQuickReply(reply.id)}
                      disabled={isLoading}
                    >
                      {reply.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </section>
        </div>

        <footer className="chatbot__footer">
          <form className="chatbot__input" onSubmit={handleSendMessage}>
            <input
              ref={inputRef}
              type="text"
              placeholder="Ketik pertanyaanmu…"
              aria-label="Masukkan pesan"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !inputValue.trim()}
              aria-label="Kirim pesan"
              className="chatbot__send-btn"
            >
              <Send size={18} strokeWidth={2} />
            </button>
          </form>
          <p className="chatbot__note">
            Tim live chat kami aktif pada pukul 09.00 - 21.00 WIB setiap hari.
          </p>
        </footer>
      </aside>
    </div>
  );
};

export default ChatbotWidget;
