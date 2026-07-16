import { useState } from 'react';

export default function Contact() {
  const [status, setStatus] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('Sending...');

    const formData = new FormData(e.currentTarget);
    // ⚠️ PASTE YOUR KEY HERE:
    formData.append("access_key", "0a394371-1618-4fa1-a000-bd29a4521291");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
      const data = await response.json();
      if (data.success) {
        setStatus("Message Sent Successfully!");
        (e.target as HTMLFormElement).reset();
      } else {
        setStatus("Error sending message.");
      }
    } catch (error) {
      setStatus("Network error.");
    }
  };

  return (
    <div className="bg-background min-h-screen pt-40 pb-32 transition-colors duration-500">
      <div className="px-6 md:px-12 max-w-5xl mx-auto text-center">
        <h1 className="text-6xl md:text-9xl font-black tracking-tightest mb-6 text-foreground uppercase italic">Let's <br/> Chat.</h1>
        <p className="text-foreground/60 text-lg md:text-xl font-medium mb-16 max-w-2xl mx-auto">
          Ready to create something amazing? Drop me a message below or email me directly at <a href="mailto:debbiereigns.co@gmail.com" className="text-accent hover:underline">debbiereigns.co@gmail.com</a>
        </p>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left max-w-4xl mx-auto">
          {/* FIXED: Added text-black dark:text-white so text is visible in light mode */}
          <input 
            type="text" 
            name="name" 
            required 
            placeholder="Your Name" 
            className="bg-surface text-black dark:text-white border border-black/5 dark:border-white/5 rounded-[2rem] p-6 focus:ring-2 focus:ring-accent outline-none font-bold" 
          />
          <input 
            type="email" 
            name="email" 
            required 
            placeholder="Your Email" 
            className="bg-surface text-black dark:text-white border border-black/5 dark:border-white/5 rounded-[2rem] p-6 focus:ring-2 focus:ring-accent outline-none font-bold" 
          />
          <textarea 
            name="message" 
            required 
            placeholder="Tell me about your project..." 
            className="md:col-span-2 bg-surface text-black dark:text-white border border-black/5 dark:border-white/5 rounded-[2rem] p-6 h-48 focus:ring-2 focus:ring-accent outline-none font-bold resize-none"
          ></textarea>
          
          <button 
            type="submit" 
            className="md:col-span-2 bg-foreground text-background font-black py-6 rounded-full text-lg uppercase tracking-widest hover:bg-accent hover:text-white transition-colors shadow-2xl"
          >
            {status || "Send Message"}
          </button>
        </form>
      </div>
    </div>
  );
}