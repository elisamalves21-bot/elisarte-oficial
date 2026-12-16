'use client';

import { useCallback, useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ExternalLink,
  Image as ImageIcon,
  Loader2,
  Lock,
  LogOut,
  MessageCircle,
  RefreshCw,
} from 'lucide-react';
import {
  ORDER_FORMAT_LABELS,
  ORDER_PRODUCT_LABELS,
  ORDER_STATUS_LABELS,
} from '@/lib/catalog';
import { getSupabaseBrowserClient, isSupabaseConfigured } from '@/lib/supabase/browser';

interface OrderRow {
  id: string;
  order_code: string;
  product_type: string;
  format_type: string;
  customer_name: string;
  customer_whatsapp: string;
  customer_email: string;
  child_name: string;
  child_age: string;
  child_traits: string;
  pet_name: string;
  pet_species: string;
  dedication: string;
  notes: string;
  reference_photo_path: string | null;
  status: string;
  created_at: string;
}

export function AdminDashboard() {
  const configured = isSupabaseConfigured();
  const [checking, setChecking] = useState(true);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  // Login
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [signingIn, setSigningIn] = useState(false);

  // Pedidos
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const loadOrders = useCallback(async () => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;

    setLoadingOrders(true);
    try {
      const { data } = await supabase
        .from('custom_orders')
        .select('*')
        .order('created_at', { ascending: false });

      setOrders(Array.isArray(data) ? (data as OrderRow[]) : []);
    } finally {
      setLoadingOrders(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    async function checkAuth() {
      const supabase = getSupabaseBrowserClient();
      if (!supabase) {
        if (active) setChecking(false);
        return;
      }

      const { data } = await supabase.auth.getUser();
      if (!active) return;

      if (data.user?.email) {
        setUserEmail(data.user.email);
        await loadOrders();
      }
      if (active) setChecking(false);
    }

    void checkAuth();
    return () => {
      active = false;
    };
  }, [loadOrders]);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAuthError(null);

    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;

    setSigningIn(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim().toLowerCase(),
        password,
      });

      if (error || !data.user) {
        setAuthError('E-mail ou senha incorretos. Crie sua conta de administradora no Supabase Authentication.');
        return;
      }

      setUserEmail(data.user.email ?? 'Elisama');
      await loadOrders();
    } finally {
      setSigningIn(false);
    }
  }

  async function handleStatusChange(orderId: string, nextStatus: string) {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;

    setUpdatingId(orderId);
    try {
      const { error } = await supabase
        .from('custom_orders')
        .update({ status: nextStatus })
        .eq('id', orderId);

      if (!error) {
        setOrders((prev) =>
          prev.map((item) => (item.id === orderId ? { ...item, status: nextStatus } : item))
        );
      }
    } finally {
      setUpdatingId(null);
    }
  }

  async function handleOpenReferencePhoto(path: string) {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;

    const { data } = await supabase.storage
      .from('order-references')
      .createSignedUrl(path, 300);

    if (data?.signedUrl) {
      window.open(data.signedUrl, '_blank', 'noopener,noreferrer');
    }
  }

  async function handleSignOut() {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;
    await supabase.auth.signOut();
    setUserEmail(null);
    setOrders([]);
  }

  if (!configured) {
    return (
      <div className="mx-auto max-w-lg rounded-3xl border border-[#E2D1F0] bg-white p-8 text-center">
        <AlertCircle className="mx-auto h-8 w-8 text-[#D62872]" aria-hidden="true" />
        <h1 className="mt-3 font-serif text-2xl font-bold text-[#220E33]">
          Supabase ainda não conectado
        </h1>
        <p className="mt-2 text-sm text-[#4A355C]">
          Configure <code>NEXT_PUBLIC_SUPABASE_URL</code> e{' '}
          <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> na Vercel (ou no <code>.env.local</code>) para
          gerenciar seus pedidos no Painel da Elisama.
        </p>
      </div>
    );
  }

  if (checking) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-3 rounded-3xl border border-[#E2D1F0] bg-white p-10 text-center">
        <Loader2 className="h-7 w-7 animate-spin text-[#D62872]" aria-hidden="true" />
        <p className="text-sm text-[#765B8A]">Verificando acesso ao painel...</p>
      </div>
    );
  }

  if (!userEmail) {
    return (
      <div className="mx-auto max-w-md rounded-3xl border border-[#E2D1F0] bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-5 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FCE4F0] text-[#D62872]">
            <Lock className="h-5 w-5" aria-hidden="true" />
          </div>
          <h1 className="mt-3 font-serif text-2xl font-bold text-[#220E33]">Painel da Elisama</h1>
          <p className="mt-1 text-xs text-[#765B8A]">
            Área privada protegida por RLS para acompanhar encomendas da ElisArte.
          </p>
        </div>

        {authError && (
          <div
            role="alert"
            className="mb-4 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700"
          >
            {authError}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1">
            <label htmlFor="admin-email" className="block text-xs font-semibold text-[#4A355C]">
              E-mail da ElisArte
            </label>
            <input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seuemail@gmail.com"
              className="min-h-[44px] w-full rounded-xl border border-[#E2D1F0] px-3.5 text-sm text-[#220E33] focus:border-[#D62872] focus:outline-none"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="admin-pass" className="block text-xs font-semibold text-[#4A355C]">
              Senha
            </label>
            <input
              id="admin-pass"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="min-h-[44px] w-full rounded-xl border border-[#E2D1F0] px-3.5 text-sm text-[#220E33] focus:border-[#D62872] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={signingIn}
            className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#D62872] px-5 text-sm font-semibold text-white hover:bg-[#B31D5D] disabled:opacity-60"
          >
            {signingIn ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Entrar no painel'}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-[#2D1247]">
            Encomendas ElisArte ({orders.length})
          </h1>
          <p className="text-xs text-[#7C6596]">Conectada como {userEmail}</p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => void loadOrders()}
            disabled={loadingOrders}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-[#E2D1F0] bg-white px-4 text-xs font-semibold text-[#220E33]"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loadingOrders ? 'animate-spin' : ''}`} />
            Atualizar
          </button>
          <button
            type="button"
            onClick={() => void handleSignOut()}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-[#E2D1F0] bg-white px-4 text-xs font-semibold text-[#4A355C]"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sair
          </button>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-[#E2D1F0] bg-white p-10 text-center text-sm text-[#765B8A]">
          Ainda não há encomendas registradas no banco. Assim que uma cliente enviar um pedido em{' '}
          <strong>/encomendar</strong>, ele aparecerá aqui!
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const digits = order.customer_whatsapp.replace(/\D/g, '');
            const waClient = `https://wa.me/55${digits.replace(/^55/, '')}?text=${encodeURIComponent(
              `Olá ${order.customer_name}! Aqui é a Elisama da ElisArte sobre o seu pedido ${order.order_code}.`
            )}`;

            return (
              <div
                key={order.id}
                className="rounded-3xl border border-[#E2D1F0] bg-white p-5 shadow-xs sm:p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-lg bg-[#FEF7E0] px-2.5 py-0.5 font-mono text-xs font-bold text-[#220E33]">
                        {order.order_code}
                      </span>
                      <span className="rounded-full bg-[#FCE4F0] px-3 py-0.5 text-xs font-semibold text-[#B31D5D]">
                        {ORDER_STATUS_LABELS[order.status] ?? order.status}
                      </span>
                      <span className="text-xs text-[#765B8A]">
                        {new Intl.DateTimeFormat('pt-BR', {
                          dateStyle: 'short',
                          timeStyle: 'short',
                        }).format(new Date(order.created_at))}
                      </span>
                    </div>
                    <h2 className="mt-2 font-serif text-xl font-bold text-[#220E33]">
                      {ORDER_PRODUCT_LABELS[order.product_type] ?? order.product_type}
                    </h2>
                    <p className="text-xs text-[#765B8A]">
                      {ORDER_FORMAT_LABELS[order.format_type] ?? order.format_type} • Cliente:{' '}
                      <strong className="text-[#220E33]">{order.customer_name}</strong> (
                      {order.customer_whatsapp})
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      aria-label={`Status do pedido ${order.order_code}`}
                      value={order.status}
                      disabled={updatingId === order.id}
                      onChange={(e) => void handleStatusChange(order.id, e.target.value)}
                      className="min-h-[38px] rounded-xl border border-[#E2D1F0] bg-[#FAF5FF] px-3 text-xs font-semibold text-[#220E33]"
                    >
                      <option value="novo">Novo pedido</option>
                      <option value="em_criacao">Em criação</option>
                      <option value="pronto">Pronto para entrega</option>
                      <option value="entregue">Entregue</option>
                      <option value="cancelado">Cancelado</option>
                    </select>

                    <a
                      href={waClient}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#5E7E6C] px-3.5 text-xs font-semibold text-white hover:opacity-90"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      WhatsApp
                    </a>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-2 rounded-2xl bg-[#FAF5FF] p-4 text-xs text-[#4A355C] sm:grid-cols-2">
                  {order.child_name && (
                    <p>
                      <strong>Criança:</strong> {order.child_name}{' '}
                      {order.child_age ? `(${order.child_age})` : ''}
                    </p>
                  )}
                  {order.pet_name && (
                    <p>
                      <strong>Pet:</strong> {order.pet_name}{' '}
                      {order.pet_species ? `(${order.pet_species})` : ''}
                    </p>
                  )}
                  {order.child_traits && (
                    <p className="sm:col-span-2">
                      <strong>Características:</strong> {order.child_traits}
                    </p>
                  )}
                  {order.dedication && (
                    <p className="sm:col-span-2">
                      <strong>Dedicatória:</strong> &ldquo;{order.dedication}&rdquo;
                    </p>
                  )}
                  {order.notes && (
                    <p className="sm:col-span-2">
                      <strong>Observações:</strong> {order.notes}
                    </p>
                  )}
                </div>

                {order.reference_photo_path && (
                  <button
                    type="button"
                    onClick={() => void handleOpenReferencePhoto(order.reference_photo_path!)}
                    className="mt-3 inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#D62872] hover:underline"
                  >
                    <ImageIcon className="h-3.5 w-3.5" />
                    Abrir foto de referência (link privado temporário)
                    <ExternalLink className="h-3 w-3" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
