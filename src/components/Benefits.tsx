export default function Benefits() {
  const benefits = [
    {
      title: "Qualidade Superior",
      description: "Materiais premium e acabamento impecável em todos os nossos produtos",
      icon: "⭐",
    },
    {
      title: "Durabilidade 2-3 Anos",
      description: "Produtos resistentes que mantêm a qualidade por anos, mesmo com uso intenso",
      icon: "🛡️",
    },
    {
      title: "Excelente Custo-Benefício",
      description: "Investimento inteligente com custo de apenas ~R$0,20/dia",
      icon: "💰",
    },
    {
      title: "Centenas de Indicações",
      description: "Clientes satisfeitos que recomendam nossos serviços",
      icon: "👥",
    },
  ];

  return (
    <section className="py-20 bg-brand-white text-brand-darkGray">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Por que escolher a <span className="text-brand-red">Sertap</span>?
          </h2>
          <p className="text-xl text-brand-darkGray/80 max-w-2xl mx-auto">
            Nossos diferenciais que garantem a melhor experiência para nossos clientes
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="text-center group"
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-brand-darkGray">
                {benefit.title}
              </h3>
              <p className="text-brand-darkGray/70 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        {/* Additional trust indicators */}
        <div className="mt-16 text-center">
          <div className="bg-brand-gray rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-4 text-brand-darkGray">
              Atendimento em todo o Ceará
            </h3>
            <p className="text-brand-darkGray/80 text-lg">
              Com sede em Fortaleza, atendemos toda a região do Ceará com a mesma qualidade e compromisso
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
