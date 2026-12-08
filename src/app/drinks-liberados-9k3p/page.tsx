import { BookOpen, Download, Gift, Mail, Sparkles } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { ARQUIVOS, urlArquivo } from '@/config/entrega';
import { marca } from '@/config/oferta';

/**
 * Página de obrigado (configurada na Kiwify: produto principal → Configurações → Página de obrigado e upsell → https://SEU-SITE/drinks-liberados-9k3p). Endereço difícil de adivinhar de propósito; não linke em lugar nenhum.
 * Entrega o treinamento e os 4 bônus na hora, sem depender do e-mail.
 * A Kiwify não manda na URL quais order bumps foram comprados, então os extras seguem só pelo e-mail.
 */
export const metadata = { title: 'Compra confirmada · Geladinhos de Drinks Lucrativos', robots: { index: false, follow: false } };

const principal = ARQUIVOS.find((a) => a.grupo === 'comece')!;
const bonus = ARQUIVOS.filter((a) => a.grupo === 'bonus');
const url = (id: string) => urlArquivo(ARQUIVOS.find((a) => a.id === id)!, '');

export default function Obrigado() {
  return (
    <main className="min-h-dvh bg-coco pb-16">
      <div className="bg-turquesa pb-12 pt-6 text-white">
        <div className="estreito">
          <Logo tamanho={96} />
          <p className="mt-7 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1.5 text-[13.5px] font-bold">✓ Pagamento confirmado</p>
          <h1 className="mt-3 font-display text-[28px] font-bold leading-tight sm:text-[34px]">Bem-vinda ao time! Seu acesso está aqui 🍹</h1>
          <p className="mt-2 text-[16px] leading-relaxed text-white/85">Baixe agora o treinamento e os 4 bônus. Salve esta página nos favoritos para voltar quando quiser.</p>
        </div>
      </div>

      <div className="estreito -mt-6 space-y-5">
        <section className="card p-5">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-limao-claro text-turquesa">
              <BookOpen size={18} />
            </span>
            <div>
              <h2 className="font-display text-[17px] font-bold leading-tight">Seu treinamento</h2>
              <p className="text-[13.5px] text-tinta/60">O Método Drink no Saquinho completo + as 30 receitas.</p>
            </div>
          </div>
          <a href={url(principal.id)} target="_blank" rel="noopener" className="btn-coral btn-brilho mt-4">
            <Download size={20} /> Abrir meu treinamento
          </a>
        </section>

        <section className="card p-5">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-limao-claro text-turquesa">
              <Gift size={18} />
            </span>
            <h2 className="font-display text-[17px] font-bold leading-tight">Seus 4 bônus</h2>
          </div>
          <div className="mt-4 space-y-2.5">
            {bonus.map((b) => (
              <a key={b.id} href={url(b.id)} target="_blank" rel="noopener" className="flex items-center gap-3 rounded-2xl bg-coco p-3.5 transition hover:bg-turquesa-claro">
                <span className="min-w-0 flex-1 font-display text-[15px] font-bold leading-snug">{b.titulo.replace(/^Bônus (\d) · /, 'Bônus $1: ')}</span>
                <Download size={18} className="shrink-0 text-turquesa" />
              </a>
            ))}
          </div>
        </section>

        <section className="card p-5">
          <h2 className="font-display text-[17px] font-bold">Por onde começar</h2>
          <ol className="mt-3 space-y-2 text-[15px] leading-relaxed text-tinta/80">
            <li><b className="text-tinta">1.</b> Abra o <b>treinamento</b> e leia o módulo 1, Começando do Zero (10 minutos).</li>
            <li><b className="text-tinta">2.</b> Escolha 2 ou 3 sabores do <b>Cardápio dos 10 Primeiros Sabores</b> (bônus 3) e faça o primeiro lote.</li>
            <li><b className="text-tinta">3.</b> Siga o <b>Plano de 7 Dias</b> (bônus 4) para fazer as primeiras vendas.</li>
          </ol>
        </section>

        <section className="card p-5">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-coral-claro text-coral-escuro">
              <Sparkles size={18} />
            </span>
            <h2 className="font-display text-[17px] font-bold leading-tight">Adicionou um material extra?</h2>
          </div>
          <p className="mt-3 text-[15px] leading-relaxed text-tinta/80">
            Os materiais extras da compra chegam em um e-mail separado em poucos minutos, com o assunto <b>“Seu material extra chegou”</b>.
          </p>
        </section>

        <section className="card p-5">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-turquesa-claro text-turquesa">
              <Mail size={18} />
            </span>
            <h2 className="font-display text-[17px] font-bold leading-tight">Você também recebe tudo por e‑mail</h2>
          </div>
          <p className="mt-3 text-[15px] leading-relaxed text-tinta/80">
            Em alguns minutos chega a mensagem <b>“Seu treinamento Geladinhos de Drinks chegou”</b>, no e-mail que você usou na compra. Não achou? Procure no spam e na aba Promoções.
          </p>
        </section>

        <p className="px-2 text-center text-[13px] leading-relaxed text-tinta/55">
          Precisa de ajuda? Fale com a gente: {marca.suporte}. Os arquivos são para uso pessoal: não compartilhe esta página.
        </p>
      </div>
    </main>
  );
}
