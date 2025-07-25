// pages/contact.tsx
import React from "react";
import Head from "next/head";
import { useState } from 'react';

export default function ContactPage() {
  const [status, setStatus] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    const data = {
      name: (form.elements.namedItem('name') as HTMLInputElement)?.value,
      email: form.email.value,
      eventType: form.eventType.value,
      eventDate: form.eventDate.value,
      message: form.message.value,
    };

    try {
      const response = await fetch('https://formspree.io/f/xldnyyog', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setStatus('Message sent!');
        form.reset();
      } else {
        setStatus('Oops! Something went wrong.');
      }
    } catch (err) {
      setStatus('Error sending message.');
    }
  };

  return (
    <>
      <Head>
        <title>Contact Us | අArt Events</title>
        <link rel="icon" href="/logo.png"/>
      </Head>
      
      <main className="min-h-screen bg-gradient-to-br from-[#0d2c33] via-[#000000] to-[#0d2c33] font-bold py-12 px-6 md:px-20">
        <h1 className="text-6xl md:text-5xl font-bold mb-8 text-center text-cyan-300 pt-20 pb-5">Contact Us</h1>

        {/* Contact Form */}
        <div className="grid md:grid-cols-2 gap-10">
          <form
      onSubmit={handleSubmit}
      className="space-y-4 bg-black p-6 rounded-xl backdrop-blur border border-cyan-300"
    >
      <div>
        <label className="block text-sm mb-1 text-cyan-200">Name</label>
        <input
          name="name"
          type="text"
          placeholder="Your name"
          className="w-full p-2 rounded bg-white/20 text-cyan-300"
          required
        />
      </div>

      <div>
        <label className="block text-sm mb-1 text-cyan-200">Email</label>
        <input
          name="email"
          type="email"
          placeholder="Your email"
          className="w-full p-2 rounded bg-white/20 text-cyan-300"
          required
        />
      </div>

      <div>
        <label className="block text-sm mb-1 text-cyan-200">Event Type</label>
        <select
          name="eventType"
          className="w-full p-2 rounded bg-white/20 text-cyan-800"
          required
        >
          <option value="Wedding">Wedding</option>
          <option value="Birthday">Birthday</option>
          <option value="Wood Art">Wood Art</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div>
        <label className="block text-sm mb-1 text-cyan-200">Date of the Event</label>
        <input
          name="eventDate"
          type="date"
          className="w-full p-2 rounded bg-white/20 text-cyan-800"
          required
        />
      </div>

      <div>
        <label className="block text-sm mb-1 text-cyan-200">Message</label>
        <textarea
          name="message"
          rows={4}
          placeholder="Type your message..."
          className="w-full p-2 rounded bg-white/20 text-cyan-300"
          required
        ></textarea>
      </div>

      <button
        type="submit"
        className="block mx-auto mt-4 px-4 py-3 border border-cyan-300 text-cyan-300 rounded-full hover:bg-cyan-800 hover:text-white transition active:bg-cyan-500 active:text-white focus:bg-cyan-400 focus:text-white"
      >
        Send Message
      </button>

      {status && (
        <p className="text-center text-sm text-cyan-300 mt-2">{status}</p>
      )}
    </form>

          {/* Contact Info + Map */}
          <div className="space-y-6">
            {/* WhatsApp / Phone */}
            <div className="flex flex-col space-y-4">
              <a
                href="https://wa.me/94711829882"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded text-center"
              >
                Message on WhatsApp
              </a>
              <a
                href="tel:+94711829882"
                className="bg-blue-500 hover:bg-blue-700 text-white py-2 px-4 rounded text-center"
              >
                Call Us
              </a>
            </div>

            {/* Business Hours */}
            <div>
              <h2 className="text-xl font-semibold mb-2 text-cyan-300">Business Hours</h2>
              <ul className="text-sm text-white/90">
                <li>Please call to book a slot.</li>  
              </ul>         
            </div>

            {/* Social Media */}
            <div>
              <h4 className="text-lg font-semibold mb-2 text-cyan-300">Follow Us</h4>
              <div className="flex space-x-4 mt-2 text-2xl">
                <a href="https://www.facebook.com/profile.php?id=100063563927716" aria-label="Facebook" className="hover:text-blue-600">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href="https://www.instagram.com/asanga_prasad?igsh=dmx6MnAya2NjbmRk" aria-label="Instagram" className="hover:text-pink-500">
                  <i className="fab fa-instagram"></i>
                </a>
              </div>
            </div>

            {/* Map */}
            <div>
              <h2 className="text-xl font-semibold mb-2 text-cyan-300">Our Location</h2>
              <div className="rounded-lg overflow-hidden h-60">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3967.5031460160076!2d80.2087543744781!3d6.062668728348035!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae173716febfb77%3A0x25cb1aabfccaf065!2z4LaFIGFydCBFdmVudA!5e0!3m2!1sen!2sus!4v1752086102813!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen              
                  className="w-full h-64 rounded-lg shadow"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
