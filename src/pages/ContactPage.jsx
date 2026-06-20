import React, { useState } from "react";
import supabase from "../lib/supabase"; 

const ContactPage = () => {
  // 1. Samee state-ka xogta foomka laga rabo
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  // 2. Qabo wax kasta oo lagu qorayo input-yada
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // 3. U dir xogta Supabase marka foomka la submit gareeyo
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatusMessage("");

    // Hubi in miiska Supabase uu yahay 'contacts'
    const { data, error } = await supabase
      .from("contacts") 
      .insert([
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
      ]);

    setLoading(false);

    if (error) {
      console.error("Error saving data:", error);
      setStatusMessage("Waan ka xunnahay, xogtii lama keedin karo. Fadlan isku day markale.");
    } else {
      setStatusMessage("Farriintaada si guul leh ayaa loo keydiyay!");
      // Nadiifi foomka ka dib marka la gudbiyo
      setFormData({ name: "", email: "", message: "" });
    }
  };

  return (
    <div className="bg-[#F5F3FF] min-h-screen py-12 px-6">
      <div className="flex flex-col md:flex-row gap-16 max-w-6xl mx-auto">

        {/* LEFT SIDE */}
        <div className="md:w-1/2 space-y-8">
          <div>
            <h1 className="text-4xl font-bold text-[#7C4DF3] mb-4">
              Get in Touch
            </h1>
            <p className="text-gray-600 text-sm leading-relaxed">
              We'd love to hear from you! Send us a message and we'll respond
              as soon as possible.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-[#E9D5FF] flex items-center justify-center text-[#7C4DF3] text-xl">
                ✉
              </div>
              <div>
                <p className="font-semibold text-gray-900">Email</p>
                <p className="text-gray-600">support@luxaher.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-[#E9D5FF] flex items-center justify-center text-[#7C4DF3] text-xl">
                ☏
              </div>
              <div>
                <p className="font-semibold text-gray-900">Phone</p>
                <p className="text-gray-600">+252 61 XXX XXXX</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-[#E9D5FF] flex items-center justify-center text-[#7C4DF3] text-xl">
                📍
              </div>
              <div>
                <p className="font-semibold text-gray-900">Address</p>
                <p className="text-gray-600">Mogadishu, Somalia</p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="md:w-1/2 bg-white p-8 rounded-3xl border border-[#E9D5FF] shadow-lg">
          
          {/* Soo bandhig fariinta guusha ama cilada */}
          {statusMessage && (
            <div className={`mb-4 p-3 rounded-xl text-sm ${statusMessage.includes('guul') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
              {statusMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Enter your name"
                className="w-full border border-[#D8B4FE] rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#7C4DF3]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Enter your email"
                className="w-full border border-[#D8B4FE] rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#7C4DF3]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Message
              </label>
              <textarea
                rows="5"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Write your message..."
                className="w-full border border-[#D8B4FE] rounded-xl px-4 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-[#7C4DF3]"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#7C4DF3] hover:bg-[#6D3FE8] text-white py-3 rounded-xl font-semibold transition duration-300 disabled:opacity-50"
            >
              {loading ? "SENDING..." : "SEND MESSAGE"}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default ContactPage;