import {FormEvent, useMemo, useState} from 'react';
import {MotionConfig, motion} from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  MapPin,
  Phone,
  Plus,
  ShoppingBag,
} from 'lucide-react';
import {Navbar} from './components/Navbar';
import {ResilientImage} from './components/ResilientImage';
import {BagLine, SacolaDrawer} from './components/SacolaDrawer';
import {
  ABOUT_IMAGE,
  ADDRESS_DISPLAY,
  buildWhatsAppUrl,
  CATEGORIES,
  formatBRL,
  HERO_IMAGE,
  HOURS_DISPLAY,
  MENU_ITEMS,
  MenuItem,
  PHONE_DISPLAY,
  ProductCategory,
} from './data/catalog';

const REVEAL_VIEWPORT = {once: true, amount: 0.18} as const;
const REVEAL_TRANSITION = {
  duration: 0.6,
  ease: [0.16, 1, 0.3, 1] as const,
};

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<
    'Todos' | ProductCategory
  >('Todos');
  const [bag, setBag] = useState<BagLine[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  // Estado do formulário de contato e encomenda
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [formErrors, setFormErrors] = useState<{
    name?: string;
    phone?: string;
    message?: string;
  }>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const totalItems = useMemo(
    () => bag.reduce((sum, line) => sum + line.quantity, 0),
    [bag],
  );

  const bagQuantityMap = useMemo(() => {
    const map = new Map<string, number>();
    for (const line of bag) {
      map.set(line.item.id, line.quantity);
    }
    return map;
  }, [bag]);

  const handleAddToBag = (item: MenuItem) => {
    setBag((prev) => {
      const existing = prev.find((line) => line.item.id === item.id);
      if (existing) {
        return prev.map((line) =>
          line.item.id === item.id
            ? {...line, quantity: line.quantity + 1}
            : line,
        );
      }
      return [...prev, {item, quantity: 1}];
    });
    setJustAddedId(item.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === item.id ? null : curr));
    }, 1200);
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((line) =>
          line.item.id === id
            ? {...line, quantity: line.quantity + delta}
            : line,
        )
        .filter((line) => line.quantity > 0),
    );
  };

  const handleRemoveFromBag = (id: string) => {
    setBag((prev) => prev.filter((line) => line.item.id !== id));
  };

  const handleClearBag = () => setBag([]);

  const photographedItems = useMemo(() => {
    const withImage = MENU_ITEMS.filter((item) => Boolean(item.image));
    if (selectedCategory === 'Todos') return withImage;
    return withImage.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const listItems = useMemo(() => {
    const withoutImage = MENU_ITEMS.filter((item) => !item.image);
    if (selectedCategory === 'Todos') return withoutImage;
    return withoutImage.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const handleContactSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errors: {name?: string; phone?: string; message?: string} = {};
    const trimmedName = name.trim();
    const digitsPhone = phone.replace(/\D/g, '');
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      errors.name = 'Informe seu nome.';
    }
    if (digitsPhone.length < 10) {
      errors.phone = 'Informe um WhatsApp com DDD.';
    }
    if (trimmedMessage.length < 4) {
      errors.message = 'Conte brevemente o que deseja encomendar.';
    }

    setFormErrors(errors);
    if (Object.keys(errors).length > 0) {
      setSubmittedUrl(null);
      return;
    }

    const bagBlock =
      bag.length > 0
        ? `\n\nItens selecionados no cardápio:\n${bag
            .map(
              (l) =>
                `• ${l.quantity}x ${l.item.name} (${formatBRL(l.item.price * l.quantity)})`,
            )
            .join('\n')}`
        : '';

    const fullText = `Olá, Chocolate do Cerrado! Meu nome é ${trimmedName} (${phone.trim()}).\n\n${trimmedMessage}${bagBlock}`;
    setSubmittedUrl(buildWhatsAppUrl(fullText));
  };

  const directWhatsAppUrl = buildWhatsAppUrl(
    'Olá, Chocolate do Cerrado! Gostaria de fazer um pedido.',
  );

  const customOrderWhatsAppUrl = buildWhatsAppUrl(
    'Olá, Chocolate do Cerrado! Gostaria de fazer uma encomenda personalizada.',
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[hsl(var(--bg))] text-[hsl(var(--ink))]">
        <Navbar />

        <main>
          {/* 1. INÍCIO — Primeira tela limpa, tipografia forte e foto de forno */}
          <section
            id="inicio"
            className="mx-auto flex min-h-[calc(100svh-5.5rem)] max-w-6xl flex-col justify-center px-5 py-12 sm:px-8 lg:py-16"
          >
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold tracking-wide text-[hsl(var(--accent-text))]">
                  Caldas Novas <span aria-hidden="true">·</span> Atendimento 24
                  horas
                </p>

                <h1 className="mt-4 font-display text-[clamp(2.65rem,4.5vw,4.35rem)] leading-[1.04] font-semibold tracking-tight text-[hsl(var(--ink))]">
                  Do forno quente ao coração do Cerrado.
                </h1>

                <p className="mt-6 max-w-md text-base leading-relaxed text-[hsl(var(--ink-secondary))] sm:text-[17px]">
                  Panetones recheados, doces artesanais e bebidas quentes
                  preparados todos os dias no Singapura Shopping.
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-5">
                  <a
                    href="#contato"
                    className="inline-flex min-h-[48px] shrink-0 whitespace-nowrap items-center gap-2 rounded-lg bg-[hsl(var(--accent))] px-7 py-3.5 text-sm font-semibold text-[hsl(var(--accent-foreground))] transition-colors duration-150 hover:bg-[hsl(var(--accent-hover))] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[hsl(var(--accent))]"
                  >
                    Entrar em contato
                    <ArrowRight className="h-4 w-4" />
                  </a>

                  <a
                    href="#produtos"
                    className="inline-flex min-h-[44px] shrink-0 whitespace-nowrap items-center border-b border-[hsl(var(--border-strong))] pb-0.5 text-sm font-semibold text-[hsl(var(--ink))] transition-colors hover:border-[hsl(var(--accent))] hover:text-[hsl(var(--accent-text))] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[hsl(var(--accent))]"
                  >
                    Explorar cardápio
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="group overflow-hidden rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--surface-warm))] shadow-sm">
                  <ResilientImage
                    src={HERO_IMAGE.src}
                    alt={HERO_IMAGE.alt}
                    aspectClassName="aspect-[16/10] sm:aspect-[16/9]"
                    priority
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Divisor discreto convidando à rolagem */}
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="h-px w-full bg-[hsl(var(--border))]" />
          </div>

          {/* 2. PRODUTOS — Cardápio Digital com ritmo editorial assimétrico */}
          <section
            id="produtos"
            className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32"
          >
            <motion.div
              initial={{opacity: 0, y: 18}}
              whileInView={{opacity: 1, y: 0}}
              viewport={REVEAL_VIEWPORT}
              transition={REVEAL_TRANSITION}
              className="flex flex-col justify-between gap-8 border-b border-[hsl(var(--border))] pb-10 lg:flex-row lg:items-end"
            >
              <div className="max-w-xl">
                <p className="text-xs font-semibold tracking-wide text-[hsl(var(--accent-text))]">
                  Cardápio Digital
                </p>
                <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,3rem)] leading-[1.1] font-semibold tracking-tight text-[hsl(var(--ink))]">
                  Feitos para saborear ainda quentes.
                </h2>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div
                  role="tablist"
                  aria-label="Filtrar cardápio por categoria"
                  className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[hsl(var(--surface))] p-1.5"
                >
                  {CATEGORIES.map((category) => {
                    const active = selectedCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedCategory(category)}
                        className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[hsl(var(--accent))] ${
                          active
                            ? 'bg-[hsl(var(--surface-elevated))] text-[hsl(var(--ink))] shadow-xs'
                            : 'text-[hsl(var(--ink-muted))] hover:text-[hsl(var(--ink))]'
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-[44px] shrink-0 whitespace-nowrap items-center gap-2 rounded-lg border border-[hsl(var(--border-strong))] bg-[hsl(var(--surface-elevated))] px-4 py-2 text-xs font-semibold text-[hsl(var(--ink))] transition-colors hover:border-[hsl(var(--accent))] hover:text-[hsl(var(--accent-text))] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[hsl(var(--accent))]"
                >
                  <ShoppingBag className="h-4 w-4 text-[hsl(var(--accent-text))]" />
                  <span>Pedido</span>
                  <span className="tabular-nums text-[hsl(var(--accent-text))]">
                    ({totalItems})
                  </span>
                </button>
              </div>
            </motion.div>

            {/* Grade assimétrica variada: destaque horizontal + par equilibrado + destaque invertido */}
            <div className="mt-14 space-y-14 lg:space-y-20">
              {selectedCategory === 'Todos' ? (
                <>
                  {/* Destaque 1 — Panetone em formato editorial amplo */}
                  {photographedItems[0] && (
                    <FeaturedHorizontalCard
                      item={photographedItems[0]}
                      imageSide="left"
                      qtyInBag={
                        bagQuantityMap.get(photographedItems[0].id) ?? 0
                      }
                      justAdded={justAddedId === photographedItems[0].id}
                      onAdd={handleAddToBag}
                    />
                  )}

                  {/* Par central — Cestas e Doces lado a lado */}
                  <div className="grid gap-10 md:grid-cols-2 lg:gap-12">
                    {photographedItems.slice(1, 3).map((item) => (
                      <MenuGridCard
                        key={item.id}
                        item={item}
                        qtyInBag={bagQuantityMap.get(item.id) ?? 0}
                        justAdded={justAddedId === item.id}
                        onAdd={handleAddToBag}
                      />
                    ))}
                  </div>

                  {/* Destaque 2 — Café & Chocolate invertido */}
                  {photographedItems[3] && (
                    <FeaturedHorizontalCard
                      item={photographedItems[3]}
                      imageSide="right"
                      qtyInBag={
                        bagQuantityMap.get(photographedItems[3].id) ?? 0
                      }
                      justAdded={justAddedId === photographedItems[3].id}
                      onAdd={handleAddToBag}
                    />
                  )}
                </>
              ) : (
                <div className="space-y-12">
                  {photographedItems.map((item) => (
                    <FeaturedHorizontalCard
                      key={item.id}
                      item={item}
                      imageSide="left"
                      qtyInBag={bagQuantityMap.get(item.id) ?? 0}
                      justAdded={justAddedId === item.id}
                      onAdd={handleAddToBag}
                    />
                  ))}
                </div>
              )}

              {/* Lista complementar tipográfica sem repetição de fotos */}
              {listItems.length > 0 && (
                <motion.div
                  initial={{opacity: 0, y: 16}}
                  whileInView={{opacity: 1, y: 0}}
                  viewport={REVEAL_VIEWPORT}
                  transition={REVEAL_TRANSITION}
                  className="border-t border-[hsl(var(--border))] pt-12"
                >
                  <h3 className="font-display text-xl font-semibold text-[hsl(var(--ink))]">
                    Outras criações do balcão
                  </h3>

                  <div className="mt-6 grid gap-x-12 gap-y-6 md:grid-cols-2">
                    {listItems.map((item) => {
                      const qty = bagQuantityMap.get(item.id) ?? 0;
                      const added = justAddedId === item.id;
                      return (
                        <div
                          key={item.id}
                          className="flex items-start justify-between gap-5 border-b border-[hsl(var(--border))] pb-6"
                        >
                          <div className="min-w-0">
                            <p className="text-xs text-[hsl(var(--ink-muted))]">
                              {item.category} <span aria-hidden="true">·</span>{' '}
                              {item.weightOrUnit}
                            </p>
                            <h4 className="mt-1 font-display text-lg font-semibold text-[hsl(var(--ink))]">
                              {item.name}
                            </h4>
                            <p className="mt-1.5 text-sm leading-relaxed text-[hsl(var(--ink-secondary))]">
                              {item.description}
                            </p>
                          </div>

                          <div className="flex shrink-0 flex-col items-end gap-2.5">
                            <span className="tabular-nums text-base font-semibold text-[hsl(var(--ink))]">
                              {formatBRL(item.price)}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleAddToBag(item)}
                              className="inline-flex min-h-[40px] shrink-0 whitespace-nowrap items-center gap-1.5 rounded-lg border border-[hsl(var(--border-strong))] px-3.5 py-2 text-xs font-semibold text-[hsl(var(--ink))] transition-colors hover:border-[hsl(var(--accent))] hover:bg-[hsl(var(--accent))] hover:text-[hsl(var(--accent-foreground))] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[hsl(var(--accent))]"
                            >
                              {added ? (
                                <>
                                  <Check className="h-3.5 w-3.5" />
                                  Adicionado
                                </>
                              ) : (
                                <>
                                  <Plus className="h-3.5 w-3.5" />
                                  Adicionar{qty > 0 ? ` (${qty})` : ''}
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </div>
          </section>

          {/* Divisor discreto */}
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="h-px w-full bg-[hsl(var(--border))]" />
          </div>

          {/* 3. SOBRE — Tradição com retrato vertical à esquerda e texto à direita */}
          <section
            id="sobre"
            className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32"
          >
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <motion.div
                initial={{opacity: 0, y: 18}}
                whileInView={{opacity: 1, y: 0}}
                viewport={REVEAL_VIEWPORT}
                transition={REVEAL_TRANSITION}
                className="lg:col-span-5"
              >
                <div className="group overflow-hidden rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--surface-warm))]">
                  <ResilientImage
                    src={ABOUT_IMAGE.src}
                    alt={ABOUT_IMAGE.alt}
                    aspectClassName="aspect-[3/4]"
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{opacity: 0, y: 18}}
                whileInView={{opacity: 1, y: 0}}
                viewport={REVEAL_VIEWPORT}
                transition={REVEAL_TRANSITION}
                className="lg:col-span-6 lg:col-start-7"
              >
                <p className="text-xs font-semibold tracking-wide text-[hsl(var(--accent-text))]">
                  Nossa Tradição
                </p>

                <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,3rem)] leading-[1.1] font-semibold tracking-tight text-[hsl(var(--ink))]">
                  Cacau nobre, temperado à mão.
                </h2>

                <div className="mt-7 space-y-5 text-base leading-[1.75] text-[hsl(var(--ink-secondary))]">
                  <p>
                    Na Chocolate do Cerrado, cada fornada nasce do cuidado
                    caseiro com o tempo do chocolate. Do brilho da temperagem
                    sobre o mármore ao aroma do café moído na hora, cultivamos o
                    prazer de servir receitas honestas e quentes.
                  </p>
                  <p>
                    Em Caldas Novas, nossas portas ficam abertas todos os dias,
                    24 horas, para receber quem busca um doce de madrugada, um
                    café da manhã tranquilo ou uma cesta especial de presente.
                  </p>
                </div>

                <div className="mt-9">
                  <a
                    href="#contato"
                    className="inline-flex min-h-[44px] shrink-0 whitespace-nowrap items-center gap-2 border-b border-[hsl(var(--accent))] pb-1 text-sm font-semibold text-[hsl(var(--accent-text))] transition-colors hover:text-[hsl(var(--ink))] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[hsl(var(--accent))]"
                  >
                    Conhecer nossa loja no Singapura Shopping
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </motion.div>
            </div>
          </section>

          {/* 4. ENCOMENDAS — Faixa centralizada de alto contraste */}
          <section
            id="encomendas"
            className="bg-[hsl(var(--dark-surface))] px-5 py-24 text-[hsl(var(--dark-ink))] sm:px-8 lg:py-32"
          >
            <motion.div
              initial={{opacity: 0, y: 18}}
              whileInView={{opacity: 1, y: 0}}
              viewport={REVEAL_VIEWPORT}
              transition={REVEAL_TRANSITION}
              className="mx-auto max-w-2xl text-center"
            >
              <p className="text-xs font-semibold tracking-wide text-[hsl(var(--accent))]">
                Encomendas Especiais
              </p>

              <h2 className="mt-4 font-display text-[clamp(2.1rem,3.6vw,3.25rem)] leading-[1.08] font-semibold tracking-tight text-[hsl(var(--dark-ink))]">
                Presentes que chegam quentes à mesa.
              </h2>

              <p className="mt-5 text-base leading-relaxed text-[hsl(var(--dark-ink-muted))]">
                Montamos cestas artesanais, panetones recheados e caixas de
                doces sob encomenda para surpreender em qualquer horário.
              </p>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <a
                  href={customOrderWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] shrink-0 whitespace-nowrap items-center gap-2 rounded-lg bg-[hsl(var(--accent))] px-7 py-3.5 text-sm font-semibold text-[hsl(var(--accent-foreground))] transition-colors duration-150 hover:bg-[hsl(var(--accent-hover))] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[hsl(var(--accent))]"
                >
                  Encomendar pelo WhatsApp
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <a
                  href="#contato"
                  className="inline-flex min-h-[48px] shrink-0 whitespace-nowrap items-center rounded-lg border border-[hsl(var(--dark-border))] px-6 py-3.5 text-sm font-semibold text-[hsl(var(--dark-ink))] transition-colors hover:border-[hsl(var(--accent))] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[hsl(var(--accent))]"
                >
                  Enviar mensagem
                </a>
              </div>
            </motion.div>
          </section>

          {/* 5. CONTATO — Informações reais à esquerda e formulário validado à direita */}
          <section
            id="contato"
            className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32"
          >
            <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
              <motion.div
                initial={{opacity: 0, y: 18}}
                whileInView={{opacity: 1, y: 0}}
                viewport={REVEAL_VIEWPORT}
                transition={REVEAL_TRANSITION}
                className="lg:col-span-5"
              >
                <p className="text-xs font-semibold tracking-wide text-[hsl(var(--accent-text))]">
                  Contato
                </p>

                <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,3rem)] leading-[1.1] font-semibold tracking-tight text-[hsl(var(--ink))]">
                  Visite ou peça agora.
                </h2>

                <p className="mt-4 text-base text-[hsl(var(--ink-secondary))]">
                  Atendemos presencialmente e por encomenda no WhatsApp sem
                  fechar as portas.
                </p>

                <dl className="mt-10 space-y-6 border-t border-[hsl(var(--border))] pt-8">
                  <div className="flex items-start gap-3.5">
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-[hsl(var(--accent-text))]"
                      strokeWidth={1.75}
                    />
                    <div>
                      <dt className="text-xs font-semibold text-[hsl(var(--ink-muted))]">
                        Endereço
                      </dt>
                      <dd className="mt-1 text-sm leading-relaxed text-[hsl(var(--ink))]">
                        {ADDRESS_DISPLAY}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone
                      className="mt-0.5 h-5 w-5 shrink-0 text-[hsl(var(--accent-text))]"
                      strokeWidth={1.75}
                    />
                    <div>
                      <dt className="text-xs font-semibold text-[hsl(var(--ink-muted))]">
                        Telefone e WhatsApp
                      </dt>
                      <dd className="mt-1">
                        <a
                          href={directWhatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="tabular-nums text-sm font-semibold text-[hsl(var(--ink))] underline decoration-[hsl(var(--border-strong))] underline-offset-4 transition-colors hover:text-[hsl(var(--accent-text))] hover:decoration-[hsl(var(--accent))]"
                        >
                          {PHONE_DISPLAY}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock
                      className="mt-0.5 h-5 w-5 shrink-0 text-[hsl(var(--accent-text))]"
                      strokeWidth={1.75}
                    />
                    <div>
                      <dt className="text-xs font-semibold text-[hsl(var(--ink-muted))]">
                        Horário de funcionamento
                      </dt>
                      <dd className="tabular-nums mt-1 text-sm text-[hsl(var(--ink))]">
                        {HOURS_DISPLAY}
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-9">
                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] shrink-0 whitespace-nowrap items-center gap-2 rounded-lg bg-[hsl(var(--accent))] px-6 py-3 text-sm font-semibold text-[hsl(var(--accent-foreground))] transition-colors hover:bg-[hsl(var(--accent-hover))] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[hsl(var(--accent))]"
                  >
                    Conversar no WhatsApp
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </motion.div>

              <motion.div
                initial={{opacity: 0, y: 18}}
                whileInView={{opacity: 1, y: 0}}
                viewport={REVEAL_VIEWPORT}
                transition={REVEAL_TRANSITION}
                className="lg:col-span-7"
              >
                <form
                  noValidate
                  onSubmit={handleContactSubmit}
                  className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--surface-elevated))] p-6 sm:p-10"
                >
                  <h3 className="font-display text-2xl font-semibold text-[hsl(var(--ink))]">
                    Enviar pedido ou dúvida
                  </h3>
                  <p className="mt-1.5 text-sm text-[hsl(var(--ink-muted))]">
                    Preencha seus dados para gerar sua mensagem pronta no
                    WhatsApp.
                  </p>

                  {totalItems > 0 && (
                    <div className="mt-5 flex items-center justify-between rounded-lg bg-[hsl(var(--accent-soft))] px-4 py-3 text-xs text-[hsl(var(--ink))]">
                      <span>
                        <strong className="font-semibold">
                          {totalItems}{' '}
                          {totalItems === 1 ? 'item selecionado' : 'itens selecionados'}
                        </strong>{' '}
                        serão incluídos automaticamente.
                      </span>
                      <button
                        type="button"
                        onClick={() => setDrawerOpen(true)}
                        className="shrink-0 font-semibold text-[hsl(var(--accent-text))] underline underline-offset-2"
                      >
                        Revisar
                      </button>
                    </div>
                  )}

                  <div className="mt-7 space-y-5">
                    <div>
                      <label
                        htmlFor="contato-nome"
                        className="block text-xs font-semibold text-[hsl(var(--ink))]"
                      >
                        Nome completo
                      </label>
                      <input
                        id="contato-nome"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          setFormErrors((prev) => ({...prev, name: undefined}));
                        }}
                        placeholder="Como podemos chamar você?"
                        className="mt-2 block min-h-[46px] w-full rounded-lg border border-[hsl(var(--border-strong))] bg-[hsl(var(--bg))] px-4 py-2.5 text-sm text-[hsl(var(--ink))] placeholder:text-[hsl(var(--ink-muted))] focus:border-[hsl(var(--accent))] focus:outline-none"
                      />
                      {formErrors.name && (
                        <p className="mt-1.5 text-xs font-medium text-[hsl(var(--accent-text))]">
                          {formErrors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contato-telefone"
                        className="block text-xs font-semibold text-[hsl(var(--ink))]"
                      >
                        Seu telefone ou WhatsApp
                      </label>
                      <input
                        id="contato-telefone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          setFormErrors((prev) => ({
                            ...prev,
                            phone: undefined,
                          }));
                        }}
                        placeholder="(64) 99999-9999"
                        className="tabular-nums mt-2 block min-h-[46px] w-full rounded-lg border border-[hsl(var(--border-strong))] bg-[hsl(var(--bg))] px-4 py-2.5 text-sm text-[hsl(var(--ink))] placeholder:text-[hsl(var(--ink-muted))] focus:border-[hsl(var(--accent))] focus:outline-none"
                      />
                      {formErrors.phone && (
                        <p className="mt-1.5 text-xs font-medium text-[hsl(var(--accent-text))]">
                          {formErrors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contato-mensagem"
                        className="block text-xs font-semibold text-[hsl(var(--ink))]"
                      >
                        O que gostaria de pedir?
                      </label>
                      <textarea
                        id="contato-mensagem"
                        name="message"
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          setFormErrors((prev) => ({
                            ...prev,
                            message: undefined,
                          }));
                        }}
                        placeholder="Ex: Gostaria de encomendar um Panetone Trufado para hoje à noite."
                        className="mt-2 block w-full rounded-lg border border-[hsl(var(--border-strong))] bg-[hsl(var(--bg))] px-4 py-3 text-sm text-[hsl(var(--ink))] placeholder:text-[hsl(var(--ink-muted))] focus:border-[hsl(var(--accent))] focus:outline-none"
                      />
                      {formErrors.message && (
                        <p className="mt-1.5 text-xs font-medium text-[hsl(var(--accent-text))]">
                          {formErrors.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] shrink-0 whitespace-nowrap items-center gap-2 rounded-lg bg-[hsl(var(--ink))] px-7 py-3 text-sm font-semibold text-[hsl(var(--bg))] transition-colors hover:bg-[hsl(var(--accent))] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[hsl(var(--accent))]"
                    >
                      Preparar mensagem no WhatsApp
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>

                  {submittedUrl && (
                    <div
                      role="status"
                      className="mt-6 rounded-xl border border-[hsl(var(--accent))] bg-[hsl(var(--accent-soft))] p-5"
                    >
                      <p className="text-sm font-semibold text-[hsl(var(--ink))]">
                        Pedido pronto para envio
                      </p>
                      <p className="mt-1 text-xs text-[hsl(var(--ink-secondary))]">
                        Clique abaixo para abrir o WhatsApp com sua mensagem já
                        preenchida.
                      </p>
                      <a
                        href={submittedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex min-h-[44px] shrink-0 whitespace-nowrap items-center gap-2 rounded-lg bg-[hsl(var(--accent))] px-5 py-2.5 text-xs font-semibold text-[hsl(var(--accent-foreground))] transition-colors hover:bg-[hsl(var(--accent-hover))]"
                      >
                        Enviar no WhatsApp agora
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  )}
                </form>
              </motion.div>
            </div>
          </section>
        </main>

        {/* RODAPÉ SIMPLES */}
        <footer className="border-t border-[hsl(var(--border))] bg-[hsl(var(--surface))]">
          <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-center">
            <div>
              <a
                href="#inicio"
                className="font-display text-lg font-semibold text-[hsl(var(--ink))]"
              >
                Chocolate do Cerrado
              </a>
              <p className="mt-2 max-w-md text-xs leading-relaxed text-[hsl(var(--ink-muted))]">
                {ADDRESS_DISPLAY} · {HOURS_DISPLAY}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[hsl(var(--ink-secondary))]">
              <a href="#inicio" className="hover:text-[hsl(var(--accent-text))]">
                Início
              </a>
              <a
                href="#produtos"
                className="hover:text-[hsl(var(--accent-text))]"
              >
                Cardápio
              </a>
              <a href="#sobre" className="hover:text-[hsl(var(--accent-text))]">
                Tradição
              </a>
              <a
                href="#encomendas"
                className="hover:text-[hsl(var(--accent-text))]"
              >
                Encomendas
              </a>
              <a
                href="#contato"
                className="hover:text-[hsl(var(--accent-text))]"
              >
                Contato
              </a>
            </div>
          </div>

          <div className="border-t border-[hsl(var(--border))] px-5 py-5 sm:px-8">
            <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 text-xs text-[hsl(var(--ink-muted))] sm:flex-row">
              <span>© 2026 Chocolate do Cerrado. Todos os direitos reservados.</span>
              <span className="tabular-nums">WhatsApp {PHONE_DISPLAY}</span>
            </div>
          </div>
        </footer>

        <SacolaDrawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          lines={bag}
          onUpdateQty={handleUpdateQty}
          onRemove={handleRemoveFromBag}
          onClear={handleClearBag}
        />
      </div>
    </MotionConfig>
  );
}

interface CardProps {
  item: MenuItem;
  qtyInBag: number;
  justAdded: boolean;
  onAdd: (item: MenuItem) => void;
}

function FeaturedHorizontalCard({
  item,
  imageSide,
  qtyInBag,
  justAdded,
  onAdd,
}: CardProps & {imageSide: 'left' | 'right'}) {
  return (
    <motion.article
      initial={{opacity: 0, y: 18}}
      whileInView={{opacity: 1, y: 0}}
      viewport={REVEAL_VIEWPORT}
      transition={REVEAL_TRANSITION}
      className="group grid items-center gap-8 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--surface-elevated))] p-4 sm:p-6 lg:grid-cols-12 lg:gap-12"
    >
      <div
        className={`overflow-hidden rounded-xl ${
          imageSide === 'right' ? 'lg:order-2 lg:col-span-7' : 'lg:col-span-7'
        }`}
      >
        {item.image && (
          <ResilientImage
            src={item.image}
            alt={item.imageAlt ?? item.name}
            aspectClassName="aspect-[4/3]"
          />
        )}
      </div>

      <div
        className={`flex flex-col justify-between px-2 py-2 sm:px-4 ${
          imageSide === 'right' ? 'lg:order-1 lg:col-span-5' : 'lg:col-span-5'
        }`}
      >
        <div>
          <p className="text-xs font-medium text-[hsl(var(--ink-muted))]">
            {item.category} <span aria-hidden="true">·</span>{' '}
            {item.weightOrUnit}
          </p>
          <h3 className="mt-2 font-display text-2xl font-semibold leading-tight text-[hsl(var(--ink))] sm:text-3xl">
            {item.name}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[hsl(var(--ink-secondary))] sm:text-base">
            {item.description}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[hsl(var(--border))] pt-6">
          <span className="tabular-nums font-display text-2xl font-semibold text-[hsl(var(--ink))]">
            {formatBRL(item.price)}
          </span>

          <button
            type="button"
            onClick={() => onAdd(item)}
            className="inline-flex min-h-[44px] shrink-0 whitespace-nowrap items-center gap-2 rounded-lg bg-[hsl(var(--accent))] px-5 py-2.5 text-xs font-semibold text-[hsl(var(--accent-foreground))] transition-colors duration-150 hover:bg-[hsl(var(--accent-hover))] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[hsl(var(--accent))]"
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4" />
                Adicionado
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" />
                Adicionar ao pedido{qtyInBag > 0 ? ` (${qtyInBag})` : ''}
              </>
            )}
          </button>
        </div>
      </div>
    </motion.article>
  );
}

function MenuGridCard({item, qtyInBag, justAdded, onAdd}: CardProps) {
  return (
    <motion.article
      initial={{opacity: 0, y: 18}}
      whileInView={{opacity: 1, y: 0}}
      viewport={REVEAL_VIEWPORT}
      transition={REVEAL_TRANSITION}
      className="group flex flex-col justify-between rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--surface-elevated))] p-4 transition-transform duration-200 hover:-translate-y-0.5 sm:p-5"
    >
      <div>
        <div className="overflow-hidden rounded-xl">
          {item.image && (
            <ResilientImage
              src={item.image}
              alt={item.imageAlt ?? item.name}
              aspectClassName="aspect-[4/3]"
            />
          )}
        </div>

        <div className="mt-5 px-1">
          <p className="text-xs font-medium text-[hsl(var(--ink-muted))]">
            {item.category} <span aria-hidden="true">·</span>{' '}
            {item.weightOrUnit}
          </p>
          <h3 className="mt-1.5 font-display text-2xl font-semibold leading-snug text-[hsl(var(--ink))]">
            {item.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[hsl(var(--ink-secondary))]">
            {item.description}
          </p>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4 border-t border-[hsl(var(--border))] px-1 pt-5">
        <span className="tabular-nums font-display text-xl font-semibold text-[hsl(var(--ink))]">
          {formatBRL(item.price)}
        </span>

        <button
          type="button"
          onClick={() => onAdd(item)}
          className="inline-flex min-h-[44px] shrink-0 whitespace-nowrap items-center gap-1.5 rounded-lg border border-[hsl(var(--border-strong))] bg-[hsl(var(--bg))] px-4 py-2 text-xs font-semibold text-[hsl(var(--ink))] transition-colors duration-150 hover:border-[hsl(var(--accent))] hover:bg-[hsl(var(--accent))] hover:text-[hsl(var(--accent-foreground))] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[hsl(var(--accent))]"
        >
          {justAdded ? (
            <>
              <Check className="h-4 w-4" />
              Adicionado
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" />
              Adicionar{qtyInBag > 0 ? ` (${qtyInBag})` : ''}
            </>
          )}
        </button>
      </div>
    </motion.article>
  );
}
