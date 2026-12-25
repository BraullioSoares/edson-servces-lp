# 🚀 COMEÇAR RÁPIDO - Edson Serviços Landing Page

## ⚡ 3 Passos para Começar

### 1️⃣ Abrir no Navegador
```bash
# Windows/Mac/Linux
Abra o arquivo: index.html
```
👉 A landing page aparecerá com cores amarelo e preto prontas para usar!

---

## ✏️ 5 Minutos de Customização

### Adicionar Seus Contactos
Edite `index.html` e procure por:
```html
<a href="tel:935068263">935 068 263</a>  <!-- Mude para seu número -->
<a href="mailto:info@edsonservicos.pt">info@edsonservicos.pt</a>  <!-- Seu email -->
```

### Adicionar Suas Fotos
1. Crie pasta: `images/`
2. Adicione suas fotos nela
3. No HTML, substitua os placeholders:
```html
<!-- De: -->
<img src="https://via.placeholder.com/400x300?text=Trabalho+1">

<!-- Para: -->
<img src="images/seu-trabalho-1.jpg">
```

### Mudar Descrições
Procure na seção relevante em `index.html` e edite o texto.

---

## 🎨 Cores

As cores já estão configuradas:
- **Amarelo**: #FFC107 (destaque, botões)
- **Preto**: #000000 (fundo, texto)

Se quiser mudar, edite `css/styles.css`:
```css
:root {
    --primary: #FFC107;      /* Mude aqui para otra cor */
    --secondary: #000000;    /* Ou aqui */
}
```

---

## 📁 Estrutura Básica

```
projeto/
├── index.html          ← Abra isto no navegador
├── css/styles.css      ← Estilos (amarelo e preto)
├── js/script.js        ← Funcionalidades
└── images/             ← Adicione suas fotos aqui
```

---

## 🎯 Checklist Rápido

- [ ] Abrir `index.html` no navegador
- [ ] Atualizar telefone e email
- [ ] Criar pasta `images/` e adicionar fotos
- [ ] Verificar no mobile (redimensionar janela)
- [ ] Testar todos os links
- [ ] Personalizar textos se necessário

---

## 🌐 Deploy (Publicar Online)

### Opção 1: GitHub Pages (RECOMENDADO)
```bash
1. Faça push para GitHub
2. Vá em Settings > Pages
3. Selecione branch "main"
4. Pronto! URL: seu-username.github.io/nome-repo
```

### Opção 2: Netlify
```bash
1. Conecte seu repositório GitHub
2. Deploy automático
```

### Opção 3: FTP
```bash
1. Upload todos os arquivos
2. Sem configuração especial necessária
```

---

## 📚 Documentação Completa

Precisa de mais detalhes?
- **DESIGN.md** - Detalhes de cores e componentes
- **STYLES.md** - Guia completo de customização
- **IMPLEMENTACAO.md** - Resumo técnico
- **RESUMO_PROJETO.txt** - Tudo em um arquivo

---

## ⚙️ Funcionalidades Já Incluídas

✅ Menu mobile responsivo  
✅ Galeria com "Ver mais"  
✅ Smooth scroll  
✅ Hover effects  
✅ Animações suaves  

Nada a instalar! Funciona direto.

---

## 🆘 Problemas Comuns

**P: As imagens não aparecem**  
R: Certifique-se que criou pasta `images/` e os caminhos estão corretos.

**P: O menu mobile não funciona**  
R: Verifique se `js/script.js` está carregado (F12 → Console)

**P: Quer mudar de amarelo/preto?**  
R: Edite as variáveis CSS em `css/styles.css`

---

## 📞 Próximas Etapas

1. ✅ Abra no navegador
2. ✅ Customize o conteúdo
3. ✅ Teste em mobile
4. ✅ Faça deploy online
5. ✅ Compartilhe com clientes

---

## ✨ Pronto!

Sua landing page está pronta! Aproveite e customize conforme necessário.

**Dúvidas?** Leia os arquivos .md inclusos no projeto.

---

**Versão**: 1.0  
**Data**: 2024  
**Status**: ✅ Pronto para usar
