"use client";

import { useState } from "react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    nome: "",
    telefone: "",
    mensagem: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { nome, telefone, mensagem } = formData;
    const subject = "Solicitação de orçamento - Sertap";
    const body = `Nome: ${nome}\nTelefone: ${telefone}\nMensagem: ${mensagem}`;
    const mailtoLink = `mailto:contato@sertap.com.br?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoLink;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contato" className="py-20 bg-brand-white text-brand-darkGray">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Entre em <span className="text-brand-red">contato</span>
          </h2>
          <p className="text-xl text-brand-darkGray/80 max-w-2xl mx-auto">
            Solicite um orçamento personalizado e descubra como podemos
            transformar seu espaço
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-6 text-brand-darkGray">
                Informações de contato
              </h3>

              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-brand-red rounded-full flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-6 h-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-brand-darkGray">
                      Telefone/WhatsApp
                    </div>
                    <a
                      href="https://wa.me/5585999800850?text=Olá%2C%20vim%20pelo%20site!%20Gostaria%20de%20mais%20informações"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-brand-red hover:text-red-700 transition-colors duration-200"
                    >
                      (85) 9 9980-0850
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-brand-red rounded-full flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-6 h-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-brand-darkGray">
                      Localização
                    </div>
                    <div className="text-brand-darkGray/80">
                      Fortaleza-CE, Brasil
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-brand-red rounded-full flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-6 h-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-brand-darkGray">
                      CNPJ
                    </div>
                    <div className="text-brand-darkGray/80">
                      37.640.829/0001-69
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-6 text-brand-darkGray">
                Área de atendimento
              </h3>
              <p className="text-brand-darkGray/80">
                Atendemos toda a região do Ceará com a mesma qualidade e
                compromisso. Entre em contato para verificar a disponibilidade
                em sua região.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-brand-gray rounded-xl p-8 border border-gray-200">
            <h3 className="text-2xl font-bold mb-6 text-brand-darkGray">
              Solicitar orçamento
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="nome"
                  className="block text-sm font-medium text-brand-darkGray mb-2"
                >
                  Nome completo *
                </label>
                <input
                  type="text"
                  id="nome"
                  name="nome"
                  required
                  value={formData.nome}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-brand-white border border-gray-300 rounded-lg text-brand-darkGray placeholder-brand-darkGray/50 focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent"
                  placeholder="Seu nome completo"
                />
              </div>

              <div>
                <label
                  htmlFor="telefone"
                  className="block text-sm font-medium text-brand-darkGray mb-2"
                >
                  Telefone/WhatsApp *
                </label>
                <input
                  type="tel"
                  id="telefone"
                  name="telefone"
                  required
                  value={formData.telefone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-brand-white border border-gray-300 rounded-lg text-brand-darkGray placeholder-brand-darkGray/50 focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent"
                  placeholder="(85) 9 9980-0850"
                />
              </div>

              <div>
                <label
                  htmlFor="mensagem"
                  className="block text-sm font-medium text-brand-darkGray mb-2"
                >
                  Mensagem *
                </label>
                <textarea
                  id="mensagem"
                  name="mensagem"
                  required
                  rows={4}
                  value={formData.mensagem}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-brand-white border border-gray-300 rounded-lg text-brand-darkGray placeholder-brand-darkGray/50 focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent resize-none"
                  placeholder="Descreva seu projeto ou solicitação..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-brand-red text-brand-white py-3 px-6 rounded-lg hover:bg-red-700 transition-colors duration-200 font-semibold shadow-sm"
              >
                Enviar solicitação
              </button>
            </form>
          </div>
        </div>

        {/* Google Maps */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold mb-6 text-center text-brand-darkGray">
            Nossa localização
          </h3>
          <div className="max-w-4xl mx-auto">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3980.8350862589273!2d-38.48584090000001!3d-3.8455543!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7c751ba6af8172d%3A0xb800cd6b17798e8c!2sSertap%20Tapetes%20Personalizado!5e0!3m2!1spt-BR!2sbr!4v1754702379444!5m2!1spt-BR!2sbr"
              width="600"
              height="450"
              style={{ border: "0" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
