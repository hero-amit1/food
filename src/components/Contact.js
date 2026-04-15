const Contact = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900 p-6">

      <div className="w-full max-w-xl backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl rounded-3xl p-10 text-white">

        <h1 className="text-4xl font-bold text-center mb-2">
          Contact Us
        </h1>

        <p className="text-center text-white/70 mb-8">
          Have a question or feedback? We’re here to help 🚀
        </p>

        <form className="flex flex-col gap-5">

          <input
            type="text"
            placeholder="Your Name"
            className="bg-white/10 border border-white/20 text-white placeholder-white/60 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400"
          />

          <input
            type="text"
            placeholder="Your Email"
            className="bg-white/10 border border-white/20 text-white placeholder-white/60 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400"
          />

          <textarea
            placeholder="Your Message"
            rows="4"
            className="bg-white/10 border border-white/20 text-white placeholder-white/60 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 resize-none"
          />

          <button
            type="submit"
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-pink-500 hover:to-purple-500 text-white font-semibold p-3 rounded-xl transition-all duration-300 shadow-lg"
          >
            Send Message ✨
          </button>

        </form>

        <div className="text-center text-white/50 text-sm mt-6">
          We usually respond within 24 hours ⚡
        </div>

      </div>
    </div>
  );
};

export default Contact;