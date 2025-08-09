export default function Testimonials() {
  const testimonials = [
    {
      name: "Maria Silva",
      company: "Academia Fitness Pro",
      location: "Fortaleza-CE",
      content: "Os tapetes personalizados da Sertap transformaram a entrada da nossa academia. Qualidade excepcional e durabilidade impressionante. Recomendo para todos!",
      rating: 5,
    },
    {
      name: "João Santos",
      company: "Loja Esportiva Santos",
      location: "Sobral-CE",
      content: "Excelente custo-benefício! Os tapetes para fachada ficaram perfeitos e já estão há 2 anos sem desgaste. Atendimento profissional e pontual.",
      rating: 5,
    },
    {
      name: "Ana Costa",
      company: "Distribuidora Costa",
      location: "Juazeiro do Norte-CE",
      content: "A Sertap superou todas as expectativas. O piso tátil instalado na nossa empresa atende perfeitamente às necessidades de acessibilidade. Muito satisfeita!",
      rating: 5,
    },
  ];

  return (
    <section id="depoimentos" className="py-20 bg-brand-white text-brand-darkGray">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            O que nossos <span className="text-brand-red">clientes</span> dizem
          </h2>
          <p className="text-xl text-brand-darkGray/80 max-w-2xl mx-auto">
            Depoimentos de clientes satisfeitos que confiaram na qualidade da Sertap
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-brand-gray rounded-xl p-8 border border-gray-200 hover:border-brand-red/30 transition-all duration-300"
            >
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-brand-red fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              
              <blockquote className="text-brand-darkGray/90 italic mb-6 leading-relaxed">
                &ldquo;{testimonial.content}&rdquo;
              </blockquote>
              
              <div className="border-t border-gray-200 pt-4">
                <div className="font-semibold text-brand-darkGray">
                  {testimonial.name}
                </div>
                <div className="text-brand-darkGray/70 text-sm">
                  {testimonial.company} • {testimonial.location}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-brand-darkGray/80 text-lg mb-6">
            Junte-se aos centenas de clientes satisfeitos que já confiaram na Sertap
          </p>
          <a
            href="https://wa.me/5585999800850?text=Olá%2C%20vim%20pelo%20site!%20Gostaria%20de%20mais%20informações"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-brand-red text-brand-white px-8 py-3 rounded-lg hover:bg-red-700 transition-colors duration-200 font-semibold shadow-sm"
          >
            Solicitar orçamento
            <svg
              className="ml-2 w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
