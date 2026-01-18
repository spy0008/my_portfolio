import { useState } from "react";
import Footer from "../components/common/Footer";
import { Link } from "react-router-dom";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email address";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    setIsSubmitting(true);

    const subject = encodeURIComponent(`Message from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );

    const mailtoLink = `mailto:namansompura2@gmail.com?subject=${subject}&body=${body}`;
    window.location.href = mailtoLink;

    setTimeout(() => setIsSubmitting(false), 1000);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <div className="min-h-screen flex flex-col justify-center px-6 lg:px-20 pt-24">
        <div className="max-w-7xl mx-auto w-full">
          <h1 className="text-[12vw] lg:text-[10vw] font-bold leading-[0.9] tracking-tighter uppercase">
            LET&apos;S
            <br />
            <span className="text-outline">TALK</span>
            <br />
            ABOUT
            <br />
            <span className="text-outline">YOUR</span>
            <br />
            PROJECT
          </h1>

          <div className="flex flex-col lg:flex-row justify-between mt-12 lg:mt-20 text-sm text-gray-400">
            <p className="max-w-xs leading-relaxed">
              Have an idea?
              <br />
              Let&apos;s build it.
              <br />
              Together.
            </p>
            <p className="max-w-xs leading-relaxed mt-6 lg:mt-0 text-right">
              Based in India
              <br />
              Available Worldwide →
            </p>
          </div>
        </div>
      </div>


      <div className="min-h-screen flex items-center justify-center px-6 lg:px-20 py-24 bg-orange-500">
        <div className="max-w-2xl w-full">
          <h2 className="text-5xl lg:text-7xl font-bold text-black mb-12 tracking-tight">
            SAY HELLO
          </h2>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-transparent border-b-2 border-black text-black placeholder-black/60 text-xl py-4 focus:outline-none"
              />
              {errors.name && (
                <p className="text-red-600 text-sm mt-2">{errors.name}</p>
              )}
            </div>

            <div>
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-transparent border-b-2 border-black text-black placeholder-black/60 text-xl py-4 focus:outline-none"
              />
              {errors.email && (
                <p className="text-red-600 text-sm mt-2">{errors.email}</p>
              )}
            </div>

            <div>
              <textarea
                name="message"
                rows={4}
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                className="w-full bg-transparent border-b-2 border-black text-black placeholder-black/60 text-xl py-4 resize-none focus:outline-none"
              />
              {errors.message && (
                <p className="text-red-600 text-sm mt-2">{errors.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-black cursor-pointer text-[#ff9100] px-12 py-5 text-xl font-bold uppercase tracking-wider hover:bg-black/80 transition-colors disabled:opacity-50 mt-8"
            >
              {isSubmitting ? "Opening..." : "Send Message →"}
            </button>
          </form>

          <div className="mt-16 pt-8 border-t border-black/20">
            <p className="text-black/60 text-sm">
              Or reach out directly at{" "}
              <Link
                to="mailto:namansompura2@gmail.com"
                className="text-black font-semibold hover:underline"
              >
                namansompura2@gmail.com
              </Link>
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Contact;
