import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Instagram, Mail, MapPin, Phone, Youtube } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Contact: React.FC = () => {
  const { t, language } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(t.contact.form.topics[0]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setTopic(t.contact.form.topics[0]);
  }, [language, t.contact.form.topics]);

  const buildWhatsappUrl = () => {
    const text = [
      'Olá Fabíola, envio esta mensagem através do site:',
      `*${t.contact.form.name}:* ${name}`,
      `*${t.contact.form.email}:* ${email}`,
      `*${t.contact.form.topic}:* ${topic}`,
      `*${t.contact.form.message}:* ${message}`,
    ].join('\n');
    return `https://wa.me/34607373858?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const url = buildWhatsappUrl();
    window.open(url, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setTopic(t.contact.form.topics[0]);
    setMessage('');
    setSubmitted(false);
  };

  return (
    <div className="animate-fadeIn">
      <section className="py-24 bg-gradient-to-b from-purple-50 to-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-6xl font-serif text-purple-950 mb-6 italic">
            {t.contact.title} <span className="text-spiritual-lavender">{t.contact.titleHighlight}</span>
          </h1>
          <p className="text-xl text-purple-800/70 font-light">{t.contact.subtitle}</p>
        </div>
      </section>

      <section
        className="relative bg-cover bg-center py-24 overflow-hidden"
        style={{ backgroundImage: "url('/assets/contact-bg.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/40 pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div>
            <h2 className="text-4xl font-serif text-white mb-10 italic drop-shadow-sm">{t.contact.infoTitle}</h2>
            <div className="space-y-10 mb-16">
              <div className="flex items-center group">
                <div className="w-16 h-16 bg-white/15 backdrop-blur-md border border-white/25 rounded-3xl shadow-sm flex items-center justify-center text-gold mr-8 group-hover:bg-white/25 transition-all duration-500">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-purple-200 mb-1">{t.contact.email.title}</p>
                  <p className="text-white font-medium text-lg drop-shadow-sm">{t.contact.email.text}</p>
                </div>
              </div>
              <div className="flex items-center group">
                <div className="w-16 h-16 bg-white/15 backdrop-blur-md border border-white/25 rounded-3xl shadow-sm flex items-center justify-center text-gold mr-8 group-hover:bg-white/25 transition-all duration-500">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-purple-200 mb-1">{t.contact.phone.title}</p>
                  <p className="text-white font-medium text-lg drop-shadow-sm">{t.contact.phone.text}</p>
                </div>
              </div>
              <div className="flex items-center group">
                <div className="w-16 h-16 bg-white/15 backdrop-blur-md border border-white/25 rounded-3xl shadow-sm flex items-center justify-center text-gold mr-8 group-hover:bg-white/25 transition-all duration-500">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-purple-200 mb-1">{t.contact.address.title}</p>
                  <p className="text-white font-medium text-lg drop-shadow-sm">{t.contact.address.text}</p>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-8 rounded-[2.5rem] border border-white/20">
              <h4 className="text-gold font-bold mb-6 uppercase tracking-widest text-xs">Siga a nossa jornada:</h4>
              <div className="flex flex-wrap gap-6 sm:space-x-8 sm:gap-0">
                <a href="https://www.instagram.com/fabiola.inua/" target="_blank" rel="noopener noreferrer" className="flex items-center text-white/90 hover:text-gold transition-colors">
                  <Instagram size={24} className="mr-3" /> @fabiola.inua
                </a>
                <a href="https://www.youtube.com/@fabiola_inua" target="_blank" rel="noopener noreferrer" className="flex items-center text-white/90 hover:text-gold transition-colors">
                  <Youtube size={24} className="mr-3" /> Fabíola Piovesan | Inuá
                </a>
              </div>
            </div>
          </div>

          <div className="bg-white/90 backdrop-blur-xl p-12 md:p-16 rounded-[4rem] shadow-2xl shadow-black/30 border border-white/40">
            {submitted ? (
              <div className="text-center py-8 space-y-6">
                <div className="w-16 h-16 rounded-full bg-purple-100 text-deep-violet flex items-center justify-center mx-auto">
                  <CheckCircle2 size={34} />
                </div>
                <h3 className="text-3xl font-serif text-deep-violet italic">
                  {t.contact.form.successTitle}
                </h3>
                <div className="pt-2 flex flex-col items-center gap-4">
                  <a
                    href={buildWhatsappUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#1ebe5d] text-white px-8 py-4 rounded-full font-semibold shadow-lg transition-all"
                  >
                    <span>{t.contact.form.whatsappButton}</span>
                    <ArrowRight size={18} />
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="text-xs font-medium text-purple-500 hover:text-deep-violet underline transition-colors"
                  >
                    {t.contact.form.sendAnother}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-purple-400 mb-3 ml-2">{t.contact.form.name}</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-6 py-4 rounded-3xl bg-purple-50/30 border border-purple-100 focus:outline-none focus:ring-2 focus:ring-purple-200 transition-all"
                      placeholder={t.contact.form.name}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-purple-400 mb-3 ml-2">{t.contact.form.email}</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-6 py-4 rounded-3xl bg-purple-50/30 border border-purple-100 focus:outline-none focus:ring-2 focus:ring-purple-200 transition-all"
                      placeholder={t.contact.form.email}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-purple-400 mb-3 ml-2">{t.contact.form.topic}</label>
                  <select
                    name="topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-6 py-4 rounded-3xl bg-purple-50/30 border border-purple-100 focus:outline-none focus:ring-2 focus:ring-purple-200 transition-all text-purple-900"
                  >
                    {t.contact.form.topics.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-purple-400 mb-3 ml-2">{t.contact.form.message}</label>
                  <textarea
                    rows={5}
                    name="message"
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-6 py-4 rounded-3xl bg-purple-50/30 border border-purple-100 focus:outline-none focus:ring-2 focus:ring-purple-200 transition-all"
                    placeholder={t.contact.form.message}
                  />
                </div>

                <button type="submit" className="w-full btn-luminous py-5 rounded-full font-bold">
                  {t.contact.form.submit}
                </button>
              </form>
            )}
          </div>
        </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;