# ElisArte Oficial — Livros Infantis Personalizados & Artesanato Afetivo

Plataforma oficial do ateliê **ElisArte** (por **Elisama Alves**, pedagoga, ilustradora e artesã com mais de 30 anos de tradição familiar no artesanato), unindo:
- **Livros Infantis Personalizados com olhar pedagógico** (linha inaugural: *Meu Melhor Amigo Pet*)
- **Bonecas de Pano Personalizadas** e **Combo Livro + Bonequinha**
- **Galeria de Trabalhos Reais** com marca d'água e carrossel
- **Sistema de Encomendas no Supabase** com segurança **RLS** e **Painel Privado (`/admin`)**

## Stack Gratuita
- **Frontend:** Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + Lucide Icons
- **Banco de Dados, Auth e Storage:** Supabase Free (RLS em todas as tabelas + bucket privado `order-references` limitado a 2 MB)
- **Hospedagem e CI:** GitHub + Vercel Hobby

## Como rodar localmente
1. Copie `.env.example` para `.env.local` e preencha `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
2. Execute `supabase/migrations/001_elisarte_schema.sql` no SQL Editor do Supabase.
3. Rode:
   ```powershell
   npm install
   npm run dev
   ```
