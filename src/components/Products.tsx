export default function Products() {
  const products = [
    {
      title: "Tapetes para fachada de loja",
      description: "Personalizados com sua marca, ideais para entrada de estabelecimentos comerciais",
      icon: "🏪",
    },
    {
      title: "Grama sintética",
      description: "Qualidade premium para áreas externas e internas, com aparência natural",
      icon: "🌱",
    },
    {
      title: "Wind banner",
      description: "Banners resistentes ao vento para eventos e promoções",
      icon: "🎯",
    },
    {
      title: "Tapetes emborrachados (Rubber Cap)",
      description: "Tapetes antiderrapantes e duráveis para áreas de alto tráfego",
      icon: "🛡️",
    },
    {
      title: "Tapetes para áreas molhadas",
      description: "Especialmente desenvolvidos para locais com umidade e água",
      icon: "💧",
    },
    {
      title: "Piso tátil",
      description: "Soluções de acessibilidade para orientação de pessoas com deficiência visual",
      icon: "♿",
    },
  ];

  return (
    <section id="produtos" className="py-20 bg-brand-gray text-brand-darkGray">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Nossos <span className="text-brand-red">Produtos</span>
          </h2>
          <p className="text-xl text-brand-darkGray/70 max-w-2xl mx-auto">
            Soluções personalizadas e sob medida para atender todas as suas necessidades
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {products.map((product, index) => (
            <div
              key={index}
              className="bg-brand-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 border border-gray-200 hover:border-brand-red/20 group"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {product.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-brand-darkGray">
                {product.title}
              </h3>
              <p className="text-brand-darkGray/70 leading-relaxed">
                {product.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-lg text-brand-darkGray/80 mb-6">
            Todos os nossos produtos são desenvolvidos sob medida para atender suas necessidades específicas
          </p>
          <a
            href="https://wa.me/5585999800850?text=Olá%2C%20vim%20pelo%20site!%20Gostaria%20de%20mais%20informações"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-brand-red text-brand-white px-8 py-3 rounded-lg hover:bg-red-700 transition-colors duration-200 font-semibold shadow-sm"
          >
            Solicitar orçamento personalizado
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
