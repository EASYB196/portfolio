import React, { useEffect, useRef, useState } from "react";

const ContactSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [status, setStatus] = useState({ message: "", type: "" }); // ✅ feedback state
  const sectionRef = useRef();
  const formRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const sendEmail = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("https://formspree.io/f/mvgbdvzg", {
        method: "POST",
        body: new FormData(formRef.current),
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        setStatus({ message: "✅ Message sent successfully!", type: "success" });
        formRef.current.reset();
      } else {
        setStatus({ message: "❌ Failed to send message. Try again.", type: "error" });
      }
    } catch (err) {
      setStatus({ message: "❌ Network error. Please try later.", type: "error" });
      console.error("Formspree Error:", err);
    }
  };

  // ✅ Auto-hide status after 3s
  useEffect(() => {
    if (status.message) {
      const timer = setTimeout(() => setStatus({ message: "", type: "" }), 3000);
      return () => clearTimeout(timer);
    }
  }, [status]);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="pb-48 pt-4 px-6 bg-black text-white overflow-hidden relative"
    >
      <div
        className={`transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        } text-center mb-12`}
      >
        <h2 className="text-4xl text-blue-600 sm:text-5xl font-bold mb-4">
          Get In Touch
        </h2>
        <p className="text-gray-400 text-xl max-w-xl mx-auto">
          Have a project idea or want to collaborate? Let’s connect!
        </p>
      </div>

      <div
        className={`max-w-4xl mx-auto transition-all duration-1000 delay-200 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <form ref={formRef} onSubmit={sendEmail} className="flex flex-col gap-6">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="bg-gray-900 border text-2xl font-semibold border-gray-700 rounded-lg p-5 focus:outline-none focus:border-blue-500 text-white"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="bg-gray-900 border text-2xl font-semibold border-gray-700 rounded-lg p-5 focus:outline-none focus:border-blue-500 text-white"
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            required
            className="bg-gray-900 border text-2xl font-semibold border-gray-700 rounded-lg p-4 focus:outline-none focus:border-blue-500 text-white resize-none"
          ></textarea>
          <button
            type="submit"
            className="bg-blue-700 hover:bg-blue-600 transition px-8 py-3 rounded-lg font-semibold text-white w-full"
          >
            Send Message
          </button>
        </form>
      </div>

      {/* ✅ Toast Notification */}
      {status.message && (
        <div
          className={`fixed bottom-6 right-6 px-4 py-3 rounded-lg shadow-lg transition-all duration-500 ${
            status.type === "success"
              ? "bg-green-600 text-white"
              : "bg-red-600 text-white"
          }`}
        >
          {status.message}
        </div>
      )}
    </section>
  );
};

export default ContactSection;
