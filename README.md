<div align="center">

<img src="public/images/marca/logo-elisarte-rock-veludo.jpg" alt="Logo ElisArte Oficial" width="180" style="border-radius: 50%;" />

# ✨ ElisArte Oficial
### *Livros Infantis Personalizados & Artesanato Afetivo*

**“Aqui criamos memórias das suas histórias.”**

[![Acessar Site ao Vivo](https://img.shields.io/badge/🌐_Acessar_Site_ao_Vivo-elisarte--oficial.vercel.app-D62872?style=for-the-badge)](https://elisarte-oficial.vercel.app/)
[![Instagram](https://img.shields.io/badge/Instagram-@elisarteoficial-7C3AED?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/elisarteoficial)

</div>

---

## Sobre o Projeto

A **ElisArte** é a plataforma oficial do ateliê autoral criado por **Elisama Alves** — pedagoga, ilustradora e artesã com mais de 30 anos de tradição familiar no artesanato afetivo.

O site une **histórias infantis personalizadas com olhar pedagógico** (ilustradas sob medida em estilos como Aquarela e Stop Motion) e **peças artesanais únicas** feitas à mão, permitindo que famílias transformem momentos especiais em livros eternos.

### Vitrine de Trabalhos Reais

| Livro em Aquarela (*O Primeiro Aninho da Luiza*) | Livro em Stop Motion (*O Primeiro Dia de Aula de Asafe*) | Artesanato Afetivo Real |
| :---: | :---: | :---: |
| <img src="public/images/livros/luiza-1-aninho/01-capa-trio.jpg" alt="Capa do livro O Primeiro Aninho da Luiza" width="240" /> | <img src="public/images/livros/asafe-primeiro-dia/01-capa-escolinha.jpg" alt="Capa do livro O Primeiro Dia de Aula de Asafe" width="240" /> | <img src="public/images/galeria-hd/trabalho-boneca-pijama-hd.jpg" alt="Boneca de pano artesanal ElisArte" width="240" /> |

---

## Principais Funcionalidades

- **Catálogo de Livros Personalizados (`/livros`):** Experiência interativa para folhear amostras reais de livros de 16 páginas com história corrida, dedicatória ilustrada, espaço para colar foto real e bônus para colorir.
- **Galeria de Artesanato em HD (`/galeria`):** Exposição de bonecas de pano, pinturas e cenografias reais com visualização sem cortes e Lightbox em tela cheia.
- **Formulário de Encomendas (`/encomendar`):** Pedidos personalizados integrados ao banco de dados com envio seguro de fotos de referência.
- **Painel Administrativo Privado (`/admin`):** Gestão de pedidos autenticada e protegida por políticas de segurança no nível da linha (RLS).

---

## Tecnologias Utilizadas

- **Frontend:** Next.js 16 (App Router), React, TypeScript e Tailwind CSS v4
- **Banco de Dados, Autenticação e Storage:** Supabase (com RLS em todas as tabelas e bucket privado para referências)
- **Publicação Contínua (CI/CD):** GitHub + Vercel

---

## Como Rodar Localmente

```bash
# 1. Clone o repositório
git clone https://github.com/elisamalves21-bot/elisarte-oficial.git
cd elisarte-oficial

# 2. Instale as dependências
npm install

# 3. Configure as variáveis de ambiente
# Copie .env.example para .env.local e preencha suas chaves do Supabase

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

---

<div align="center">
  Feito com carinho por <strong>Elisama Alves</strong> • <a href="https://elisarte-oficial.vercel.app/">elisarte-oficial.vercel.app</a>
</div>
