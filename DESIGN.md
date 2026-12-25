# Design da Landing Page - Edson Serviços

## 🎨 Paleta de Cores

### Cores Principais
- **Amarelo Primário**: #FFC107 - Usado para destaque, botões e acentos
- **Preto**: #000000 - Cor de fundo, textos principais
- **Cinza Claro**: #F5F5F5 - Fundo de seções alternadas
- **Branco**: #FFFFFF - Fundo cards e textos claros

### Cores Complementares
- **Texto Escuro**: #333333
- **Texto Médio**: #666666
- **Cinza Borda**: #EEEEEE
- **Preto Gradiente**: #1a1a1a

## 📐 Tipografia

### Fonte Principal
**Segoe UI** (fallback: Tahoma, Geneva, Verdana, sans-serif)
- Moderna
- Legível em qualquer tamanho
- Profissional

### Hierarquia de Tamanhos
- **H1 Hero**: 3.5rem (desktop) / 2.2rem (tablet) / 1.8rem (mobile)
- **H2 Section**: 2.5rem (desktop) / 2rem (tablet) / 1.5rem (mobile)
- **H3 Cards**: 1.5rem
- **Body**: 1rem
- **Small**: 0.9rem

## 🏗️ Estrutura de Layout

### Grid System
- 12 colunas responsivas
- Max width: 1200px
- Padding: 20px em mobile

### Seções
1. **Navbar** - Sticky, background preto com logo amarelo
2. **Hero** - Full width, gradient preto com destaque amarelo
3. **Services** - Grid 3 colunas com cards branco
4. **Before/After** - 3 cards com comparação lado a lado
5. **Gallery** - Grid auto-fit com lazy loading
6. **Testimonials** - Fundo escuro com cards semi-transparentes
7. **About** - Branco com features em grid
8. **Contact** - 4 cards com informações
9. **Footer** - Preto com borda amarela

## 🎯 Componentes

### Botões
- **Primary**: Amarelo (#FFC107) com texto preto
- **Secondary**: Preto com borda amarela, texto amarelo
- Padding: 12px 30px
- Border radius: 5px
- Hover: Transformação -2px e shadow maior

### Cards
- Border-top: 4px amarelo
- Box-shadow: 0 2px 10px rgba(0,0,0,0.1)
- Hover: Transformação -10px e shadow maior
- Border-radius: 8px

### Ícones
- Font Awesome 6.4.0
- Cor: Amarelo (#FFC107)
- Tamanho variável conforme contexto

## 🎬 Animações

### Transições
- Suavidade: 0.3s ease
- Hover effects em todos elementos interativos
- Underline animado em links

### Keyframes
- **slideInDown**: Hero title
- **slideInUp**: Cards ao entrar em viewport
- **fadeIn**: Fade in geral

### Efeitos de Scroll
- Smooth scroll em links âncora
- Navbar shadow ao scroll
- Intersection Observer para animações de entrada

## 📱 Responsividade

### Breakpoints
- **Mobile**: até 480px
- **Tablet**: 481px - 768px
- **Desktop**: 769px+

### Ajustes por Tamanho
- **Mobile**: Menu hamburger, fontes menores, layout coluna única
- **Tablet**: Grid 2 colunas, fontes médias
- **Desktop**: Grid 3+ colunas, fontes grandes

## ✨ Features Especiais

### Navbar
- Position sticky
- Hover effects em links
- Underline animado ao hover
- Menu hamburger com animação de X ao abrir

### Hero Section
- Gradient background
- Pseudo-elementos com radial-gradient para destaque
- Animação slide in down no título

### Gallery
- Lazy loading com Native Image API
- Sistema "Ver mais / Mostrar menos"
- Números de identificação em amarelo

### Testimonials
- Backdrop blur effect
- Border-left em amarelo
- Hover com aumento de opacity

### Contact Cards
- Icon em amarelo
- Hover transform e shadow
- Link em amarelo com hover underline

## 🔧 Customização de Cores

Para mudar as cores, edite as variáveis CSS em `css/styles.css`:

```css
:root {
    --primary: #FFC107;           /* Amarelo */
    --primary-dark: #FFB300;      /* Amarelo Escuro */
    --secondary: #000000;         /* Preto */
    --light: #F5F5F5;             /* Cinza Claro */
    --text-dark: #333333;         /* Texto Escuro */
    --text-light: #666666;        /* Texto Médio */
    --white: #FFFFFF;             /* Branco */
}
```

## 🎨 Inspiração de Design

O design foi inspirado em:
- **fabiolopescanalizador.pt** - Layout limpo e profissional
- **Cor Amarelo**: Associada a confiança, energia e profissionalismo
- **Cor Preto**: Sofisticação e elegância
- **Moderno**: CSS Grid, Flexbox e media queries

## 📊 Performance Considerations

- Minimal CSS (15KB comprimido)
- Lazy loading de imagens
- Sem dependências externas (exceto Font Awesome)
- Smooth 60fps animations
- Mobile-first approach

---

**Versão**: 1.0  
**Atualizado**: 2024
