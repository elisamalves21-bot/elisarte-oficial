import type { Metadata } from 'next';
import { AdminDashboard } from '@/components/admin/admin-dashboard';

export const metadata: Metadata = {
  title: 'Painel da Elisama | ElisArte',
  description: 'Área privada de gerenciamento de encomendas da ElisArte.',
};

export default function AdminPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <AdminDashboard />
    </section>
  );
}
