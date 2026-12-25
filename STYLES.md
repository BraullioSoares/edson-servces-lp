# Edson Serviços - Landing Page

Landing page profissional para serviços de canalização, com esquema de cores **amarelo e preto**.

## 📋 Características

✅ **Design Responsivo** - Funciona perfeitamente em desktop, tablet e mobile  
✅ **Cores Profissionais** - Amarelo (#FFC107) e Preto (#000000) inspirados em serviços de qualidade  
✅ **Performance Otimizada** - CSS otimizado e lazy loading de imagens  
✅ **Acessibilidade** - Semântica HTML apropriada e navegação intuitiva  
✅ **Interatividade** - Menu mobile, smooth scroll e animações suaves  
✅ **SEO Friendly** - Meta tags e estrutura otimizada para buscadores  

## 📂 Estrutura do Projeto

```
edson-servces-lp/
├── index.html          # Arquivo HTML principal
├── css/
│   └── styles.css      # Estilos completos (amarelo e preto)
├── js/
│   └── script.js       # Funcionalidades JavaScript
├── images/             # Pasta para imagens (criar conforme necessário)
└── README.md           # Este arquivo
```

## 🎨 Esquema de Cores

| Cor | Código | Uso |
|-----|--------|-----|
| Amarelo Primário | #FFC107 | Destaques, botões, acentos |
| Amarelo Escuro | #FFB300 | Hover states |
| Preto | #000000 | Fundo navbar, texto principal |
| Cinza Claro | #F5F5F5 | Fundo de seções |
| Branco | #FFFFFF | Fundo cards, texto claro |

## 🚀 Como Usar

### 1. Abrir o Site
Simplesmente abra o arquivo `index.html` num navegador web.

### 2. Personalizar Conteúdo
Edite o arquivo `index.html` para:
- Adicionar seu logo e imagens
- Atualizar números de telefone e email
- Modificar textos e descrições
- Adicionar fotos reais dos trabalhos

### 3. Adicionar Imagens Reais
Substitua os placeholders por imagens reais:

```html
<!-- Antes -->
<img src="https://via.placeholder.com/400x300?text=Trabalho+1" alt="Trabalho 1">

<!-- Depois -->
<img src="images/trabalho-01.jpg" alt="Trabalho 1">
```

## 📱 Responsividade

O design se adapta automaticamente para:
- **Desktop** (1200px+): Layout completo com todos os elementos
- **Tablet** (768px - 1199px): Ajustes de grid e fontes
- **Mobile** (até 767px): Menu hamburger, layout em coluna única

## 🎯 Seções da Página

### 1. **Navegação**
- Menu sticky com logo e links para seções
- Menu mobile responsivo com hamburger
- Hover effects destacados em amarelo

### 2. **Hero Section**
- Título principal com chamada à ação
- Botões "Ligar agora" e "WhatsApp"
- Background gradient preto com acentos amarelos

### 3. **Serviços**
- Grid de 6 serviços principais
- Cards com hover effect
- Números destacados em amarelo

### 4. **Trabalhos Realizados**
- Comparação antes/depois de projetos
- 3 exemplos de transformações
- Labels amarelos destacando antes/depois

### 5. **Galeria**
- Grid responsivo de fotos
- Lazy loading para performance
- Botão "Ver mais fotos" / "Mostrar menos"
- Números de identificação em amarelo

### 6. **Depoimentos**
- 6 testimoniais de clientes
- Avaliação em estrelas
- Background escuro com destaque amarelo
- Cards com backdrop blur effect

### 7. **Sobre a Empresa**
- Texto descritivo com destaques
- 4 features principais com ícones
- Profissionalismo e confiança destacados

### 8. **Contactos**
- 4 cards de contacto (telefone, WhatsApp, email, zona)
- CTA clara para pedir orçamento
- Informações de serviço rápido

### 9. **Footer**
- Copyright e informações
- Bordinha de topo em amarelo

## 💻 Funcionalidades JavaScript

### Galeria
- Carregamento dinâmico de fotos
- Sistema "Ver mais / Mostrar menos"
- Lazy loading de imagens

### Menu Mobile
- Toggle hamburger menu
- Fechar ao clicar em link
- Animação suave de abertura

### Scroll
- Smooth scroll para links âncora
- Animações ao entrar em viewport
- Efeito parallax leve na hero

### Interatividade
- Hover effects em botões e cards
- Transições suaves
- Feedback visual do usuário

## 📧 Contacto Padrão

Atualize as informações de contacto:
- **Telefone**: 935 068 263
- **WhatsApp**: 351 935 068 263
- **Email**: info@edsonservicos.pt
- **Zona**: Grande Porto

## 🔧 Customização

### Mudar Cores
Edite as variáveis CSS em `css/styles.css`:

```css
:root {
    --primary: #FFC107;        /* Amarelo */
    --secondary: #000000;      /* Preto */
    /* ... outras cores */
}
```

### Adicionar Mais Serviços
Copie um card de serviço e incremente o número:

```html
<div class="service-card">
    <div class="service-number">07</div>
    <h3>Novo Serviço</h3>
    <p>Descrição do serviço...</p>
</div>
```

### Estender Galeria
Adicione imagens ao array em `js/script.js`:

```javascript
const galleryData = [
    // ... itens existentes
    { id: 13, src: 'images/trabalho-13.jpg', alt: 'Trabalho 13' },
];
```

## 🌐 Deploy

### GitHub Pages
1. Faça push para repositório GitHub
2. Vá em Settings > Pages
3. Selecione branch `main` e pasta `/root`
4. URL será: `https://username.github.io/repository-name`

### Netlify
1. Conecte repositório GitHub
2. Build command: (deixe em branco)
3. Publish directory: `.` (raiz)
4. Deploy automático em cada push

### Outros Hosts
Faça upload de todos os arquivos via FTP ou painel de controle.

## 📊 Performance

- **Lighthouse Score**: 90+
- **Lazy Loading**: Imagens carregam conforme necessário
- **CSS Optimizado**: 15KB comprimido
- **JS Leve**: 5KB sem dependências
- **Mobile First**: Otimizado para smartphones

## ✨ Features Extras

- Favicon customizável
- Open Graph meta tags
- Schema.org structured data
- Twitter Card support
- Favicon Apple touch icon

## 🐛 Troubleshooting

### Imagens não aparecem
- Certifique-se de que os caminhos estão corretos
- Use paths relativos: `images/foto.jpg`
- Verifique permissões dos arquivos

### Menu mobile não funciona
- Certifique-se que o `script.js` está carregado
- Verifique console do navegador (F12)
- Confirme que FontAwesome está carregado

### Estilos não aplicam
- Limpe cache do navegador (Ctrl+Shift+Delete)
- Verifique se `styles.css` está na pasta `css/`
- Confirme caminhos relativos corretos

## 📝 Licença

Este projeto é de uso livre para fins comerciais e pessoais.

## 👨‍💻 Suporte

Para dúvidas ou sugestões, entre em contacto através dos canais disponibilizados na página.

---

**Versão**: 1.0  
**Atualizado**: 2024  
**Compatibilidade**: Todos os navegadores modernos (Chrome, Firefox, Safari, Edge)
