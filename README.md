# Sertap - Tapetes Personalizados

Landing page profissional para a Sertap, empresa especializada em tapetes personalizados em Fortaleza-CE.

## 🚀 Características

- **Design Moderno**: Interface elegante com cores da marca (preto, branco, vermelho)
- **Responsivo**: Otimizado para desktop, tablet e mobile
- **SEO Otimizado**: Meta tags, Open Graph, JSON-LD, sitemap.xml e robots.txt
- **Performance**: Lazy loading de imagens, otimização de assets
- **Acessibilidade**: Navegação por teclado, alt texts, focus states
- **Componentes Modulares**: Estrutura organizada e reutilizável

## 🛠️ Tecnologias

- **Next.js 15** - Framework React com App Router
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização utilitária
- **Turbopack** - Bundler rápido para desenvolvimento

## 📁 Estrutura do Projeto

```
sertap/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Layout principal com metadata
│   │   ├── page.tsx            # Página principal
│   │   ├── globals.css         # Estilos globais
│   │   ├── robots.ts           # Robots.txt
│   │   ├── sitemap.ts          # Sitemap.xml
│   │   └── manifest.ts         # Web app manifest
│   ├── components/
│   │   ├── Header.tsx          # Cabeçalho com navegação
│   │   ├── Hero.tsx            # Seção hero principal
│   │   ├── Products.tsx        # Grid de produtos
│   │   ├── Benefits.tsx        # Diferenciais da empresa
│   │   ├── Gallery.tsx         # Galeria de trabalhos
│   │   ├── Testimonials.tsx    # Depoimentos de clientes
│   │   ├── InstagramSection.tsx # Seção Instagram
│   │   ├── ContactSection.tsx  # Formulário de contato
│   │   ├── Footer.tsx          # Rodapé
│   │   └── WhatsAppFloatingButton.tsx # Botão flutuante WhatsApp
│   ├── data/
│   │   └── trabalhos.ts             # Array de imagens da galeria
│   └── lib/
│       └── seo.ts              # Configurações SEO
├── public/
│   └── assets/
│       ├── logo.jpeg           # Logo da empresa
│       └── trabalhos/               # Imagens dos trabalhos (34 arquivos)
└── tailwind.config.ts          # Configuração Tailwind
```

## 🎨 Cores da Marca

```css
brand: {
  black: "#0a0a0a",    /* Fundo escuro */
  white: "#ffffff",    /* Texto branco */
  red: "#dc2626",      /* Destaque vermelho */
}
```

## 🚀 Como Executar

1. **Instalar dependências**:
   ```bash
   npm install
   ```

2. **Executar em desenvolvimento**:
   ```bash
   npm run dev
   ```

3. **Build para produção**:
   ```bash
   npm run build
   ```

4. **Executar produção**:
   ```bash
   npm start
   ```

## 📝 Manutenção

### Adicionar/Remover Imagens da Galeria

1. **Adicionar imagens**:
   - Coloque as novas imagens em `public/assets/trabalhos/`
   - Adicione os nomes dos arquivos em `src/data/trabalhos.ts`

2. **Remover imagens**:
   - Delete os arquivos de `public/assets/trabalhos/`
   - Remova os nomes dos arquivos de `src/data/trabalhos.ts`

### Atualizar Conteúdo

- **Textos**: Edite diretamente nos componentes em `src/components/`
- **Produtos**: Modifique o array em `src/components/Products.tsx`
- **Depoimentos**: Atualize o array em `src/components/Testimonials.tsx`
- **SEO**: Edite `src/lib/seo.ts`

### Informações de Contato

- **WhatsApp**: (85) 9 9980-0850
- **CNPJ**: 37.640.829/0001-69
- **Localização**: Fortaleza-CE
- **Instagram**: @sertap_tapetespersonalizado

## 🎯 SEO e Performance

### Meta Tags Implementadas

- Title otimizado para "tapetes personalizados Fortaleza"
- Description com palavras-chave relevantes
- Open Graph para redes sociais
- JSON-LD para rich snippets
- Sitemap.xml e robots.txt

### Palavras-chave Principais

- tapetes personalizados Fortaleza
- tapete para fachada de loja Fortaleza
- grama sintética Fortaleza
- piso tátil Fortaleza
- wind banner Fortaleza

## 🔧 Configurações

### Tailwind CSS

Cores personalizadas configuradas em `tailwind.config.ts`:
- `brand-black`: #0a0a0a
- `brand-white`: #ffffff  
- `brand-red`: #dc2626

### Fontes

- **Inter**: Fonte principal (Google Fonts)
- **Sistema**: Fallback para fontes do sistema

## 📊 Analytics

O botão flutuante do WhatsApp está preparado para receber tracking de analytics. Para implementar:

1. Adicione seu código de analytics em `src/components/WhatsAppFloatingButton.tsx`
2. Implemente o tracking no método `handleClick`

## 🎨 Personalização

### Cores

Para alterar as cores da marca, edite `tailwind.config.ts`:

```typescript
colors: {
  brand: {
    black: "#sua-cor-preta",
    white: "#sua-cor-branca", 
    red: "#sua-cor-vermelha",
  },
}
```

### Layout

- **Header**: Navegação fixa no topo
- **Hero**: Seção principal com CTAs
- **Sections**: Alternância entre fundos claros e escuros
- **Footer**: Informações da empresa e links rápidos

## 📱 Responsividade

- **Mobile First**: Design otimizado para dispositivos móveis
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px)
- **Grid System**: Layout adaptativo com CSS Grid e Flexbox

## 🔍 Acessibilidade

- **Navegação por teclado**: Todos os elementos são navegáveis
- **Screen readers**: Alt texts e labels apropriados
- **Focus states**: Indicadores visuais de foco
- **Semântica**: HTML semântico com landmarks

## 🚀 Deploy

### Vercel (Recomendado)

1. Conecte seu repositório ao Vercel
2. Configure as variáveis de ambiente se necessário
3. Deploy automático a cada push

### Outras Plataformas

- **Netlify**: Compatível com Next.js
- **AWS Amplify**: Suporte nativo
- **DigitalOcean App Platform**: Deploy simples

## 📞 Suporte

Para dúvidas ou suporte técnico, entre em contato através do WhatsApp: (85) 9 9980-0850

---

**Sertap - Tapetes Personalizados**  
Fortaleza-CE, Brasil  
CNPJ: 37.640.829/0001-69
