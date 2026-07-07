import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  Award,
  Car,
  CarFront,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  CreditCard,
  Gem,
  Headphones,
  Heart,
  MapPin,
  Menu,
  MessageCircle,
  Play,
  RefreshCw,
  Search,
  ShieldCheck,
  Truck,
  UserRound,
  Wrench,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Vehicle = {
  year: string;
  title: string;
  version: string;
  transmission: string;
  mileage: string;
  price: string;
  imageClass: string;
};

type CategoryItem = {
  title: string;
  className?: string;
  imageClass?: string;
};

const heroImage = "/homepage/mit-seminovos-hero.png";

const navItems = ["Veículos", "Comprar", "Vender meu carro", "Lojas", "Financiamento", "Institucional", "Blog"];

const categoryNav: Array<{ label: string; icon: LucideIcon }> = [
  { label: "SUV", icon: CarFront },
  { label: "Sedan", icon: Car },
  { label: "Picapes", icon: Truck },
  { label: "Hatch", icon: Car },
  { label: "Premium", icon: Gem },
  { label: "Elétricos e Híbridos", icon: Zap },
];

const vehicles: Vehicle[] = [
  {
    year: "2025",
    title: "Jeep Compass",
    version: "2.0 Limited 4x4",
    transmission: "Automático",
    mileage: "12.000 km",
    price: "R$ 159.900",
    imageClass: "bg-[position:64%_46%] saturate-75",
  },
  {
    year: "2024",
    title: "Toyota Corolla Cross",
    version: "1.8 VVT-I Hybrid Premium",
    transmission: "Automático",
    mileage: "8.500 km",
    price: "R$ 139.900",
    imageClass: "bg-[position:60%_46%] brightness-110 saturate-50",
  },
  {
    year: "2023",
    title: "Ford Ranger",
    version: "3.2 Limited 4x4",
    transmission: "Automático",
    mileage: "22.000 km",
    price: "R$ 189.900",
    imageClass: "bg-[position:70%_46%] brightness-70 saturate-75",
  },
  {
    year: "2024",
    title: "Chevrolet Tracker",
    version: "1.2 Turbo Premier",
    transmission: "Automático",
    mileage: "9.000 km",
    price: "R$ 124.900",
    imageClass: "bg-[position:66%_47%] hue-rotate-[330deg] saturate-150",
  },
];

const categoryCards: CategoryItem[] = [
  { title: "SUV", imageClass: "bg-[position:68%_45%]" },
  { title: "Picapes", imageClass: "bg-[position:58%_48%]" },
  { title: "Sedan", imageClass: "bg-[position:48%_47%]" },
  { title: "Premium", className: "col-span-3", imageClass: "bg-[position:62%_46%]" },
  { title: "Elétricos e Híbridos", className: "col-span-3", imageClass: "bg-[position:80%_45%]" },
];

const trustItems: Array<{ title: string; text: string; icon: LucideIcon }> = [
  { title: "Garantia", text: "Até 12 meses", icon: ShieldCheck },
  { title: "Revisados", text: "100% revisados", icon: Wrench },
  { title: "Procedência", text: "Laudo cautelar aprovado", icon: Award },
  { title: "Financiamento", text: "As melhores condições", icon: CreditCard },
  { title: "Avaliação do usado", text: "Na troca, valorizamos", icon: RefreshCw },
  { title: "Atendimento", text: "Consultores especializados", icon: Headphones },
];

const processSteps: Array<{ title: string; text: string; icon: LucideIcon; active?: boolean }> = [
  { title: "1. Escolha seu carro", text: "Navegue, compare e encontre o seminovo ideal para você.", icon: Search, active: true },
  { title: "2. Simule e aprove", text: "Simule o financiamento e envie seus documentos.", icon: ClipboardCheck },
  { title: "3. Fale com um consultor", text: "Nossos especialistas vão te ajudar em tudo.", icon: MessageCircle },
  { title: "4. Retire seu carro", text: "Finalize e saia de carro novo com segurança.", icon: CarFront },
];

const testimonials = [
  { quote: "Atendimento excelente e total transparência. Recomendo!", name: "Rafael A.", imageClass: "bg-[position:48%_46%]" },
  { quote: "Encontrei o carro que queria e o processo foi muito fácil.", name: "Juliana M.", imageClass: "bg-[position:58%_45%]" },
  { quote: "Veículo impecável e entrega mais rápida do que imaginei.", name: "Bruno S.", imageClass: "bg-[position:68%_43%]" },
];

const stores = [
  { name: "Matriz", address: "Av. Washington Soares, 605\nEdson Queiroz, Fortaleza/CE" },
  { name: "Mito Eusébio", address: "Av. Eusébio de Queiroz, 2770\nEusébio/CE" },
  { name: "Mito Maracanaú", address: "Av. Mystical Steinbruch, 6000\nMaracanaú/CE" },
];

const footerColumns = [
  { title: "Veículos", links: ["Todos os veículos", "SUV", "Sedan", "Picapes", "Hatch", "Premium", "Elétricos e Híbridos"] },
  { title: "Institucional", links: ["Quem somos", "Nossas lojas", "Trabalhe conosco", "Política de privacidade", "LGPD"] },
  { title: "Serviços", links: ["Financiamento", "Consultoria", "Seguro auto", "Avaliação do usado"] },
  { title: "Ajuda", links: ["Dúvidas frequentes", "Como comprar", "Garantia", "Contato"] },
];

export function MitSeminovosHomepage() {
  return (
    <main className="min-h-screen bg-white text-[#08090d]">
      <SiteHeader />
      <HeroSection />
      <ArrivalsSection />
      <CategoryShowcase />
      <TrustSection />
      <ProcessSection />
      <ValuationSection />
      <TestimonialsSection />
      <StoresFooter />
    </main>
  );
}

function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 h-[68px] border-b border-white/5 bg-black/90 text-white backdrop-blur-xl">
      <div className="mx-auto flex h-full max-w-[1240px] items-center justify-between px-7">
        <Link href="#inicio" aria-label="MIT Seminovos" className="shrink-0">
          <BrandLogo />
        </Link>

        <nav aria-label="Navegação principal" className="hidden items-center gap-[31px] lg:flex">
          {navItems.map((item) => (
            <Link key={item} href="#" className="flex items-center gap-1 text-[13px] font-bold text-white/90 transition hover:text-white">
              {item}
              {item === "Comprar" ? <ChevronDown aria-hidden className="h-3 w-3" /> : null}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-[18px] lg:flex">
          <button aria-label="Favoritos" className="text-white transition hover:text-white/80">
            <Heart aria-hidden className="h-5 w-5" strokeWidth={1.8} />
          </button>
          <button aria-label="Minha conta" className="text-white transition hover:text-white/80">
            <UserRound aria-hidden className="h-5 w-5" strokeWidth={1.8} />
          </button>
          <Button asChild size="sm">
            <Link href="#contato"><MessageCircle aria-hidden className="h-4 w-4" />Fale conosco</Link>
          </Button>
        </div>

        <button aria-label="Abrir menu" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 lg:hidden">
          <Menu aria-hidden className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
}

function BrandLogo() {
  return (
    <span className="inline-flex flex-col leading-[.88] tracking-[-.02em]">
      <span className="text-[33px] font-black">MIT<span className="ml-1 inline-block h-[22px] w-[22px] rounded-full bg-[#df111c]" /></span>
      <span className="text-[17px] font-bold">seminovos</span>
    </span>
  );
}

function HeroSection() {
  return (
    <section id="inicio" className="relative min-h-[548px] overflow-hidden bg-[#050607] pt-[68px] text-white">
      <Image src={heroImage} alt="SUV seminovo premium em frente a uma concessionária" fill priority sizes="100vw" className="object-cover object-center opacity-95" />
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,.88)_0%,rgba(0,0,0,.66)_36%,rgba(0,0,0,.10)_68%,rgba(0,0,0,.58)_100%),linear-gradient(180deg,rgba(0,0,0,.04)_0%,#050607_96%)]" />
      <div className="relative mx-auto max-w-[1240px] px-7 pt-[58px]">
        <div className="relative w-[545px] max-w-full">
          <h1 className="max-w-[430px] text-[58px] font-black leading-[.92] tracking-[-.03em]">Encontre o seminovo ideal <span className="block text-[#df111c]">para você.</span></h1>
          <p className="mt-5 max-w-[430px] text-[18px] font-semibold leading-[1.35] text-white/95">Procedência certificada, garantia e a segurança de quem tem mais de 50 anos de história.</p>
          <form className="mt-[30px] flex h-[62px] w-[545px] max-w-full overflow-hidden rounded-[5px] bg-white shadow-[0_22px_50px_rgba(0,0,0,.28)]" aria-label="Busca de veículos">
            <label htmlFor="vehicle-search" className="sr-only">Busque por marca, modelo ou palavra-chave</label>
            <input id="vehicle-search" type="search" placeholder="Busque por marca, modelo ou palavra-chave" className="h-full flex-1 border-0 px-6 text-[14px] text-[#202126] outline-none placeholder:text-[#a3a6ad]" />
            <button type="submit" aria-label="Pesquisar" className="flex h-full w-[70px] items-center justify-center text-[#111]">
              <Search aria-hidden className="h-7 w-7" strokeWidth={1.8} />
            </button>
          </form>
          <Link href="#busca-avancada" className="absolute bottom-0 left-[570px] flex h-[62px] min-w-[142px] items-center justify-center rounded-[4px] border border-white/15 bg-black/60 text-[12px] font-extrabold text-white">Busca avançada</Link>
        </div>
      </div>
      <CategoryNavigation />
    </section>
  );
}

function CategoryNavigation() {
  return (
    <nav aria-label="Categorias de veículos" className="absolute bottom-0 left-1/2 grid h-[86px] w-[min(1240px,calc(100vw-56px))] -translate-x-1/2 grid-cols-6 items-center border-t border-white/10 text-white">
      {categoryNav.map(({ label, icon: Icon }, index) => (
        <Link key={label} href="#categorias" className={cn("flex h-10 items-center justify-center gap-4 text-[13px] font-extrabold", index !== categoryNav.length - 1 && "border-r border-white/15")}>
          <Icon aria-hidden className="h-7 w-7" strokeWidth={1.45} />
          {label}
        </Link>
      ))}
    </nav>
  );
}

function ArrivalsSection() {
  return (
    <section id="veiculos" className="relative bg-[linear-gradient(120deg,#fff,#f7f7f8)] px-[max(28px,calc((100vw-1240px)/2))] py-[54px] pb-[50px]">
      <SectionHeader eyebrow="Chegaram agora" title="Recém-chegados" actionLabel="Ver todos os veículos" actionVariant="red" />
      <CarouselArrow direction="left" />
      <div className="grid grid-cols-4 gap-[19px]">
        {vehicles.map((vehicle) => <VehicleCard key={vehicle.title} vehicle={vehicle} />)}
      </div>
      <CarouselArrow direction="right" />
      <PaginationDots activeIndex={0} count={4} />
    </section>
  );
}

function SectionHeader({ eyebrow, title, actionLabel, actionVariant = "red" }: { eyebrow?: string; title: string; actionLabel?: string; actionVariant?: "red" | "white" }) {
  return (
    <div className="mb-[30px] flex items-end justify-between gap-6">
      <div>
        {eyebrow ? <p className="mb-1.5 text-[13px] font-black uppercase text-[#df111c]">{eyebrow}</p> : null}
        <h2 className="text-[38px] font-black leading-none tracking-[-.03em]">{title}</h2>
      </div>
      {actionLabel ? <Button asChild variant={actionVariant === "white" ? "outlineWhite" : "outlineRed"} size="md"><Link href="#">{actionLabel}</Link></Button> : null}
    </div>
  );
}

function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  return (
    <article className="overflow-hidden rounded-[6px] border border-black/5 bg-white shadow-[0_18px_45px_rgba(8,9,13,.08)]">
      <div className={cn("relative h-[178px] bg-[image:linear-gradient(180deg,rgba(0,0,0,.02),rgba(0,0,0,.20)),url('/homepage/mit-seminovos-hero.png')] bg-[length:185%,cover]", vehicle.imageClass)}>
        <span className="absolute left-4 top-3.5 rounded-[4px] bg-[#df111c] px-2.5 py-1.5 text-[12px] font-black text-white">{vehicle.year}</span>
      </div>
      <div className="relative min-h-[148px] px-[18px] py-[18px]">
        <h3 className="mb-1 text-[15px] font-black">{vehicle.title}</h3>
        <p className="text-[12px] font-semibold text-[#6d717b]">{vehicle.version}</p>
        <div className="my-[18px] flex gap-5 text-[12px] font-semibold text-[#6d717b]"><span>{vehicle.transmission}</span><span>{vehicle.mileage}</span></div>
        <strong className="text-[20px] font-black">{vehicle.price}</strong>
        <button aria-label={`Favoritar ${vehicle.title}`} className="absolute bottom-[18px] right-[17px] text-[#555]"><Heart aria-hidden className="h-5 w-5" strokeWidth={1.7} /></button>
      </div>
    </article>
  );
}

function CarouselArrow({ direction }: { direction: "left" | "right" }) {
  const Icon = direction === "left" ? ChevronLeft : ChevronRight;
  return (
    <button aria-label={direction === "left" ? "Anterior" : "Próximo"} className={cn("absolute top-1/2 z-10 grid h-[46px] w-[46px] place-items-center rounded-full bg-white shadow-[0_12px_34px_rgba(8,9,13,.12)]", direction === "left" ? "left-[max(10px,calc((100vw-1320px)/2))]" : "right-[max(10px,calc((100vw-1320px)/2))]")}>
      <Icon aria-hidden className="h-7 w-7" strokeWidth={1.7} />
    </button>
  );
}

function PaginationDots({ count, activeIndex }: { count: number; activeIndex: number }) {
  return (
    <div aria-hidden className="mt-7 flex justify-center gap-3">
      {Array.from({ length: count }).map((_, index) => <span key={index} className={cn("h-[7px] w-[7px] rounded-full bg-[#cfd1d5]", index === activeIndex && "bg-[#df111c]")} />)}
    </div>
  );
}

function CategoryShowcase() {
  return (
    <section id="categorias" className="bg-[radial-gradient(circle_at_70%_10%,rgba(255,255,255,.11),transparent_34%),#050607] px-[max(28px,calc((100vw-1240px)/2))] py-8 pb-[35px] text-white">
      <div className="mb-[26px] flex items-end justify-between gap-6">
        <div><p className="text-[24px] leading-none text-white">Encontre o seu</p><h2 className="text-[38px] font-black leading-none tracking-[-.03em]">por categoria</h2></div>
        <Button asChild variant="outlineWhite" size="md"><Link href="#">Ver todas as categorias</Link></Button>
      </div>
      <div className="grid grid-cols-6 gap-4">
        {categoryCards.map((card) => <CategoryCard key={card.title} item={card} />)}
      </div>
    </section>
  );
}

function CategoryCard({ item }: { item: CategoryItem }) {
  return (
    <Link href="#" className={cn("relative col-span-2 flex min-h-[151px] flex-col justify-center overflow-hidden rounded-[5px] bg-[image:linear-gradient(90deg,rgba(0,0,0,.80),rgba(0,0,0,.24)),url('/homepage/mit-seminovos-hero.png')] bg-cover px-6", item.className, item.imageClass)}>
      <span className="text-[28px] font-black">{item.title}</span>
      <small className="mt-[22px] inline-flex items-center gap-2 text-[13px] font-extrabold">Ver veículos <span className="grid h-6 w-6 place-items-center rounded-full border border-white/60"><ArrowRight aria-hidden className="h-3.5 w-3.5" /></span></small>
    </Link>
  );
}

function TrustSection() {
  return (
    <section className="grid grid-cols-[300px_1fr] items-center gap-[38px] bg-[linear-gradient(120deg,#fff,#f7f7f8)] px-[max(28px,calc((100vw-1240px)/2))] py-[42px]">
      <div><p className="text-[19px] font-semibold">Por que escolher</p><h2 className="text-[34px] font-black leading-none tracking-[-.03em]">a Mito Seminovos?</h2></div>
      <div className="grid grid-cols-6 gap-[25px] text-center">
        {trustItems.map(({ title, text, icon: Icon }) => <article key={title}><Icon aria-hidden className="mx-auto h-[35px] w-[35px]" strokeWidth={1.45} /><h3 className="mb-3 mt-[13px] text-[14px] font-black">{title}</h3><p className="text-[12px] font-semibold leading-[1.35] text-[#4d5159]">{text}</p></article>)}
      </div>
    </section>
  );
}

function ProcessSection() {
  return (
    <section className="grid grid-cols-[260px_1fr] items-start gap-[45px] border-t border-[#f0f0f1] bg-[linear-gradient(120deg,#fff,#f7f7f8)] px-[max(28px,calc((100vw-1240px)/2))] py-[58px] pb-[46px]">
      <div><p className="mb-1.5 text-[13px] font-black uppercase text-[#df111c]">Comprar é simples</p><h2 className="text-[38px] font-black leading-none tracking-[-.03em]">Como funciona</h2></div>
      <div className="grid grid-cols-4 gap-[38px]">
        {processSteps.map((step, index) => <StepItem key={step.title} step={step} isLast={index === processSteps.length - 1} />)}
      </div>
    </section>
  );
}

function StepItem({ step, isLast }: { step: { title: string; text: string; icon: LucideIcon; active?: boolean }; isLast: boolean }) {
  const Icon = step.icon;
  return (
    <article className="relative text-center">
      {!isLast ? <span aria-hidden className="absolute right-[-27px] top-[35px] text-[28px] text-[#555]">→</span> : null}
      <span className={cn("mx-auto mb-6 grid h-[78px] w-[78px] place-items-center rounded-full bg-[#ececef]", step.active && "bg-[#df111c] text-white shadow-[0_18px_44px_rgba(223,17,28,.30)]")}><Icon aria-hidden className="h-8 w-8" strokeWidth={1.55} /></span>
      <h3 className="mb-3 text-[13px] font-black">{step.title}</h3>
      <p className="text-[12px] font-semibold leading-[1.45] text-[#555a63]">{step.text}</p>
    </article>
  );
}

function ValuationSection() {
  return (
    <section id="vender" className="grid grid-cols-[315px_1fr] items-center gap-[52px] bg-[linear-gradient(100deg,#08090d,#15181c)] px-[max(28px,calc((100vw-1240px)/2))] py-[46px] text-white">
      <div><p className="text-[31px] leading-[.95]">Descubra quanto</p><h2 className="max-w-[300px] text-[38px] font-black leading-none tracking-[-.03em]">vale o seu carro</h2><small className="mt-3.5 block text-[13px] font-semibold text-white/85">É rápido, gratuito e sem compromisso.</small></div>
      <form className="grid grid-cols-[1fr_180px] gap-[18px]" aria-label="Avaliar veículo">
        <label htmlFor="plate" className="sr-only">Digite a placa do seu veículo</label>
        <input id="plate" placeholder="Digite a placa do seu veículo" className="h-[62px] rounded-[5px] border-0 bg-white px-6 text-[#202126] outline-none ring-1 ring-black/10 placeholder:text-[#9ca0a8] focus:ring-2 focus:ring-[#df111c]" />
        <Button size="lg">Avaliar agora</Button>
      </form>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="relative bg-[linear-gradient(120deg,#fff,#f7f7f8)] px-[max(28px,calc((100vw-1240px)/2))] py-[52px] pb-[43px]">
      <h2 className="mb-7 text-[32px] font-black leading-none tracking-[-.03em]">Quem compra, recomenda</h2>
      <CarouselArrow direction="left" />
      <div className="grid grid-cols-3 gap-5">
        {testimonials.map((testimonial) => <TestimonialCard key={testimonial.name} testimonial={testimonial} />)}
      </div>
      <CarouselArrow direction="right" />
      <PaginationDots count={4} activeIndex={2} />
    </section>
  );
}

function TestimonialCard({ testimonial }: { testimonial: { quote: string; name: string; imageClass: string } }) {
  return (
    <article className={cn("relative flex min-h-[202px] flex-col justify-end overflow-hidden rounded-[6px] bg-[image:linear-gradient(180deg,rgba(0,0,0,.08),rgba(0,0,0,.85)),url('/homepage/mit-seminovos-hero.png')] bg-cover px-[22px] py-[22px] text-white", testimonial.imageClass)}>
      <button aria-label={`Assistir depoimento de ${testimonial.name}`} className="absolute left-1/2 top-[62px] grid h-[38px] w-[38px] -translate-x-1/2 place-items-center rounded-full bg-white text-[#111]"><Play aria-hidden className="h-4 w-4 fill-current" /></button>
      <p className="mb-[13px] text-[18px] font-semibold leading-[1.28]">“{testimonial.quote}”</p>
      <strong className="text-[13px]">{testimonial.name}</strong>
    </article>
  );
}

function StoresFooter() {
  return (
    <footer id="lojas" className="bg-[radial-gradient(circle_at_75%_0%,rgba(255,255,255,.08),transparent_26%),#090a0c] px-[max(28px,calc((100vw-1240px)/2))] py-[34px] pb-[26px] text-white">
      <div className="grid grid-cols-[290px_repeat(3,1fr)] items-start gap-[25px]">
        <div><p className="text-[24px] leading-none text-white/85">Encontre uma</p><h2 className="mb-[22px] text-[32px] font-black leading-none tracking-[-.03em]">loja perto de você</h2><Button asChild variant="outlineWhite" size="sm"><Link href="#">Ver unidades</Link></Button></div>
        {stores.map((store) => <StoreCard key={store.name} store={store} />)}
      </div>
      <div className="mt-11 grid grid-cols-[260px_repeat(4,1fr)] items-start gap-[34px]">
        <div><BrandLogo /><div className="mt-6 flex gap-4 text-white/80"><span>f</span><span>◎</span><span>▶</span></div><p className="mt-7 text-[12px] leading-[1.65] text-white/70">© 2026 Mito Seminovos. Todos os direitos reservados.</p></div>
        {footerColumns.map((column) => <FooterColumn key={column.title} column={column} />)}
      </div>
    </footer>
  );
}

function StoreCard({ store }: { store: { name: string; address: string } }) {
  return (
    <article className="grid grid-cols-[92px_1fr] gap-x-3.5 text-[12px]">
      <div className="row-span-3 h-[70px] rounded-[4px] bg-[image:url('/homepage/mit-seminovos-hero.png')] bg-cover bg-center" />
      <h3 className="mb-2 text-[13px] font-black">{store.name}</h3>
      <p className="whitespace-pre-line leading-[1.45] text-white/75">{store.address}</p>
      <Link href="#" className="mt-2 inline-flex items-center gap-1 font-extrabold"><MapPin aria-hidden className="h-3.5 w-3.5" />Ver no mapa</Link>
    </article>
  );
}

function FooterColumn({ column }: { column: { title: string; links: string[] } }) {
  return (
    <nav aria-label={column.title} className="flex flex-col">
      <h3 className="mb-2 text-[12px] font-black">{column.title}</h3>
      {column.links.map((link) => <Link key={link} href="#" className="text-[12px] leading-[1.65] text-white/70 transition hover:text-white">{link}</Link>)}
    </nav>
  );
}
