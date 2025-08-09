import Link from "next/link";
import HeroCarousel from "./HeroCarousel";

export default function Hero() {
  return (
    <section id="inicio" className="min-h-screen flex items-center justify-center bg-brand-white text-brand-darkGray relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-red/10 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* Left Column - Text Content */}
          <div className="text-center lg:text-left">
            {/* let this text red */}
            <h1 className="text-4xl text-red-600 md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              SERTAP
              <br />
              <span className="text-2xl md:text-3xl lg:text-4xl font-normal text-black">
                Tapetes personalizados
              </span>
            </h1>

            <p className="text-lg md:text-xl lg:text-2xl mb-8 text-brand-darkGray/90 max-w-2xl mx-auto lg:mx-0">
              Qualidade superior com durabilidade de{" "}
              <span className="text-brand-red font-semibold">2-3 anos</span> e custo-benefício 
              excepcional de apenas{" "}
              <span className="text-brand-red font-semibold">~R$0,20/dia</span>
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
              <Link
                href="https://wa.me/5585999800850?text=Olá%2C%20vim%20pelo%20site!%20Gostaria%20de%20mais%20informações"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-brand-red text-brand-white px-8 py-4 rounded-lg hover:bg-red-700 transition-all duration-200 font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 w-full sm:w-auto text-center"
              >
                Fale no WhatsApp
              </Link>
              
            </div>

            {/* Trust indicators */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto lg:mx-0">
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-brand-red mb-2">2-3</div>
                <div className="text-brand-darkGray/80">Anos de durabilidade em média</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-brand-red mb-2">1000+</div>
                <div className="text-brand-darkGray/80">Clientes satisfeitos</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-brand-red mb-2">~R$0,20/dia</div>
                <div className="text-brand-darkGray/80">Custo baseado na vida útil do produto</div>
              </div>
            </div>
          </div>

          {/* Right Column - Carousel */}
          <div className="flex justify-center lg:justify-end">
            <HeroCarousel />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-brand-darkGray/60"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
}
