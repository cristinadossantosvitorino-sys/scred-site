import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FileText,
  Mail,
  MessageCircle,
  Percent,
  Phone,
  Shield,
  Wallet,
  Facebook,
  Instagram,
} from "lucide-react";

// ✅ Landing page pronta para um negócio de crédito.
// Personalize: nome/brand, WhatsApp, e-mail, CNPJ, endereço e textos.

const BRAND = {
  name: "$cred+ Soluções Financeiras",
  tagline: "Crédito com transparência e atendimento humano.",
  city: "João Pessoa - PB",
  whatsapp: "5583921420715", // DDI+DDD+Número (sem +)
  phoneDisplay: "(83) 92142-0715",
  email: "scredmaissolucoesfinanceiras@gmail.com",
  cnpj: "00.000.000/0000-00",
  address: "João Pessoa - Paraíba (atendimento online e presencial)",
  hours: "Seg–Sex: 08:00–18:00",
  primaryOffer: "Crédito para CLT e INSS • análise personalizada",
  instagramUrl: "https://www.instagram.com/crisssaantos",
  facebookUrl: "https://www.facebook.com/share/18KoCLcgFU/",
} as const;

type Simulation = {
  installment: number;
  total: number;
  interest: number;
};

function currencyBRL(value: number) {
  if (Number.isNaN(value)) return "R$ 0,00";
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

function computeSimulation(amount: number, months: number, ratePctMonthly: number): Simulation {
  const P = clamp(amount || 0, 0, 1_000_000);
  const n = clamp(months || 1, 1, 120);
  const i = clamp((ratePctMonthly || 0) / 100, 0, 0.2);

  if (i === 0) {
    const installment = P / n;
    return { installment, total: P, interest: 0 };
  }

  const installment = (P * i * Math.pow(1 + i, n)) / (Math.pow(1 + i, n) - 1);
  const total = installment * n;
  const interest = total - P;
  return { installment, total, interest };
}

export default function LoanBusinessSite() {
  const [amount, setAmount] = useState<number | string>(5000);
  const [months, setMonths] = useState<number | string>(12);
  const [rate, setRate] = useState<number | string>(2.8); // taxa ao mês (%). Ajuste conforme seu modelo.
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(true);

  const simulation = useMemo(() => {
    return computeSimulation(Number(amount) || 0, Number(months) || 1, Number(rate) || 0);
  }, [amount, months, rate]);

  const waLink = useMemo(() => {
    const text = encodeURIComponent(
      `Olá! Vim pelo site da ${BRAND.name}.\n\nQuero simular um crédito.\n\nValor: ${currencyBRL(Number(amount) || 0)}\nPrazo: ${months} meses\nTaxa estimada: ${rate}% a.m.\n\nNome: ${name || ""}\nWhatsApp: ${phone || ""}\nMensagem: ${message || ""}`
    );
    return `https://wa.me/${BRAND.whatsapp}?text=${text}`;
  }, [amount, months, rate, name, phone, message]);

  const fade = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  // Basic self-checks (executa só em dev; ajuda a evitar regressões)
  if (process.env.NODE_ENV !== "production") {
    // Existing tests (não altere)
    console.assert(currencyBRL(0).startsWith("R$"), "currencyBRL should format BRL");
    console.assert(clamp(5, 0, 10) === 5, "clamp should keep value in range");
    console.assert(clamp(-1, 0, 10) === 0, "clamp should clamp low");
    console.assert(clamp(99, 0, 10) === 10, "clamp should clamp high");

    // Added tests
    console.assert(typeof currencyBRL(123.45) === "string", "currencyBRL should return string");
    const s0 = computeSimulation(1000, 10, 0);
    console.assert(Math.round(s0.total) === 1000, "zero rate total should equal principal");
    const s1 = computeSimulation(1000, 10, 2);
    console.assert(s1.total >= 1000, "positive rate should not reduce total");
    const s2 = computeSimulation(-500, 10, 2);
    console.assert(s2.total >= 0, "negative principal should clamp to 0");
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-900 via-blue-800 to-blue-950">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-blue-950/80 text-white backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            {/* Logo em texto (não depende de arquivo) */}
            <div className="flex flex-col leading-none">
              <div className="flex items-end gap-1">
                <span className="text-4xl font-extrabold tracking-tight">$</span>
                <span className="text-2xl font-bold tracking-tight">cred</span>
                <span className="text-3xl font-bold tracking-tight text-blue-300">+</span>
              </div>
              <span className="text-xs font-medium tracking-wide text-blue-200">SOLUÇÕES FINANCEIRAS</span>
            </div>

            <div className="leading-tight">
              <div className="text-2xl font-bold tracking-tight">{BRAND.name}</div>
              <div className="text-xs text-blue-200/90">
                {BRAND.primaryOffer} • {BRAND.city}
              </div>
            </div>
          </div>

          <nav className="hidden items-center gap-6 md:flex">
            <a className="text-sm text-blue-100 hover:text-white" href="#como-funciona">
              Como funciona
            </a>
            <a className="text-sm text-blue-100 hover:text-white" href="#simulador">
              Simulador
            </a>
            <a className="text-sm text-blue-100 hover:text-white" href="#faq">
              Dúvidas
            </a>
            <a className="text-sm text-blue-100 hover:text-white" href="#contato">
              Contato
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              title="Instagram"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href={BRAND.facebookUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              title="Facebook"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
            >
              <Facebook className="h-4 w-4" />
            </a>

            <Badge className="hidden sm:inline-flex rounded-xl bg-blue-700 text-white">
              Atendimento {BRAND.hours}
            </Badge>
            <Button asChild className="rounded-2xl bg-blue-600 text-white hover:bg-blue-700">
              <a href={waLink} target="_blank" rel="noreferrer">
                <MessageCircle className="mr-2 h-4 w-4" /> Falar no WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </header>

      {/* WhatsApp flutuante (alta conversão) */}
      <a
        href={waLink}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg hover:bg-emerald-600"
        aria-label="WhatsApp"
        title="WhatsApp"
      >
        <MessageCircle className="h-7 w-7" />
      </a>

      {/* Hero */}
      <main>
        <section className="mx-auto max-w-6xl px-4 pt-12 md:pt-16">
          <div className="grid gap-6 md:grid-cols-12 md:items-center">
            <motion.div variants={fade} initial="hidden" animate="show" className="md:col-span-7">
              <Badge className="rounded-xl bg-blue-700 text-white">Análise rápida • Sem burocracia</Badge>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white md:text-5xl">
                Empréstimo e consignado para CLT e INSS em João Pessoa
              </h1>
              <p className="mt-4 text-base text-blue-100/90 md:text-lg">
                {BRAND.tagline} Atendemos CLT e INSS — e fazemos análise personalizada para outros perfis.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="rounded-2xl bg-blue-600 text-white hover:bg-blue-700">
                  <a href="#simulador">
                    Simular agora <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-2xl border-white/30 bg-transparent text-white hover:bg-white/10"
                >
                  <a href="#como-funciona">Ver como funciona</a>
                </Button>
              </div>

              {/* Selos de confiança */}
              <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
                <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-white">
                  <Shield className="h-3.5 w-3.5" /> Atendimento seguro
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-white">
                  <FileText className="h-3.5 w-3.5" /> Contrato transparente
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-white">
                  <MessageCircle className="h-3.5 w-3.5" /> Suporte humano
                </span>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {[
                  { icon: Clock, t: "Resposta rápida", d: "Retorno em até 1 dia útil" },
                  { icon: Shield, t: "Transparência", d: "Condições explicadas, sem surpresa" },
                  { icon: FileText, t: "Documentos", d: "Lista objetiva e simples" },
                ].map((it, idx) => (
                  <Card key={idx} className="rounded-2xl bg-white/95">
                    <CardHeader className="pb-3">
                      <CardTitle className="flex items-center gap-2 text-base">
                        <it.icon className="h-4 w-4" /> {it.t}
                      </CardTitle>
                      <CardDescription>{it.d}</CardDescription>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </motion.div>

            <motion.div variants={fade} initial="hidden" animate="show" className="md:col-span-5">
              <Card className="rounded-3xl bg-white/95 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg">Simulação rápida</CardTitle>
                  <CardDescription>Confira uma estimativa e envie no WhatsApp.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Valor (R$)</Label>
                    <Input
                      inputMode="numeric"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="rounded-2xl"
                    />
                    <div className="text-xs text-muted-foreground">Ex.: 1000, 5000, 12000</div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label>Prazo (meses)</Label>
                      <Input
                        inputMode="numeric"
                        value={months}
                        onChange={(e) => setMonths(e.target.value)}
                        className="rounded-2xl"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Taxa estimada (% a.m.)</Label>
                      <Input
                        inputMode="decimal"
                        value={rate}
                        onChange={(e) => setRate(e.target.value)}
                        className="rounded-2xl"
                      />
                    </div>
                  </div>

                  <Separator />

                  <div className="grid gap-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Parcela estimada</span>
                      <span className="font-semibold">{currencyBRL(simulation.installment)}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Total estimado</span>
                      <span className="font-semibold">{currencyBRL(simulation.total)}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Juros estimados</span>
                      <span className="font-semibold">{currencyBRL(simulation.interest)}</span>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      *Valores estimados para referência. A proposta final pode variar conforme análise e modalidade.
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Seu nome</Label>
                    <Input value={name} onChange={(e) => setName(e.target.value)} className="rounded-2xl" />
                  </div>
                  <div className="space-y-2">
                    <Label>Seu WhatsApp</Label>
                    <Input
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="rounded-2xl"
                      placeholder="(DDD) 9XXXX-XXXX"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Mensagem (opcional)</Label>
                    <Textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="rounded-2xl"
                      placeholder="Ex.: sou CLT / sou aposentado(a) / preciso para..."
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <Checkbox checked={consent} onCheckedChange={(v) => setConsent(Boolean(v))} />
                    <span className="text-xs text-muted-foreground">
                      Concordo em ser contatado(a) por WhatsApp/telefone para retorno da simulação.
                    </span>
                  </div>

                  <Button
                    asChild
                    size="lg"
                    disabled={!consent}
                    className="w-full rounded-2xl bg-blue-600 text-white hover:bg-blue-700"
                  >
                    <a href={waLink} target="_blank" rel="noreferrer">
                      Enviar simulação no WhatsApp <ArrowRight className="ml-2 h-4 w-4" />
                    </a>
                  </Button>

                  <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                    <Shield className="h-3.5 w-3.5" /> Seus dados são usados apenas para contato.
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </section>

        {/* Como funciona */}
        <section id="como-funciona" className="mx-auto mt-14 max-w-6xl px-4 pb-4 md:mt-20">
          <motion.div variants={fade} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">Como funciona</h2>
                <p className="mt-2 text-blue-100/90">Um processo simples em 3 passos.</p>
              </div>
              <Badge className="hidden md:inline-flex rounded-xl bg-blue-700 text-white">Sem pegadinha</Badge>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {[
                {
                  icon: Percent,
                  title: "1) Simule",
                  desc: "Escolha valor e prazo. A simulação mostra uma estimativa de parcela e total.",
                },
                {
                  icon: FileText,
                  title: "2) Envie documentos",
                  desc: "RG/CNH, comprovante de renda e comprovante de residência (ex.: conta de luz).",
                },
                {
                  icon: Wallet,
                  title: "3) Assine e receba",
                  desc: "Após aprovação, formalizamos e liberamos conforme o combinado.",
                },
              ].map((s, idx) => (
                <Card key={idx} className="rounded-3xl bg-white/95">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base">
                      <s.icon className="h-4 w-4" /> {s.title}
                    </CardTitle>
                    <CardDescription>{s.desc}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>

            <Alert className="mt-6 rounded-2xl border-white/10 bg-white/95">
              <AlertTitle className="flex items-center gap-2">
                <Shield className="h-4 w-4" /> Transparência
              </AlertTitle>
              <AlertDescription>
                Informamos condições e taxas antes de qualquer contratação. A proposta final depende de análise.
              </AlertDescription>
            </Alert>
          </motion.div>
        </section>

        {/* Modalidades */}
        <section className="mx-auto mt-10 max-w-6xl px-4">
          <motion.div variants={fade} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
            <h2 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">Modalidades</h2>
            <p className="mt-2 text-blue-100/90">Escolha a opção mais adequada ao seu perfil.</p>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {[
                {
                  title: "Consignado CLT (quando disponível)",
                  bullets: ["Condições conforme vínculo e margem", "Análise rápida", "Acompanhamento digital"],
                },
                {
                  title: "Consignado INSS",
                  bullets: ["Para aposentados e pensionistas", "Taxas geralmente menores", "Regras conforme benefício"],
                },
                {
                  title: "Análise para beneficiários do Bolsa Família",
                  bullets: [
                    "Avaliação responsável e orientada",
                    "Sem desconto direto no benefício",
                    "Sujeito a regras e disponibilidade",
                  ],
                },
              ].map((p, idx) => (
                <Card key={idx} className="rounded-3xl bg-white/95">
                  <CardHeader>
                    <CardTitle className="text-base">{p.title}</CardTitle>
                    <CardDescription>Condições conforme análise.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm">
                      {p.bullets.map((b, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                    <Button asChild className="mt-4 w-full rounded-2xl bg-blue-600 text-white hover:bg-blue-700">
                      <a href={waLink} target="_blank" rel="noreferrer">
                        Quero uma proposta
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Simulador anchor */}
        <div id="simulador" className="mx-auto max-w-6xl px-4">
          <Separator className="my-12 bg-white/20" />
        </div>

        {/* Prova social */}
        <section className="mx-auto max-w-6xl px-4">
          <motion.div variants={fade} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
            <h2 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">Atendimento que resolve</h2>
            <p className="mt-2 text-blue-100/90">
              Depoimentos (modelo). Troque pelos seus reais assim que tiver.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {[
                {
                  name: "Cliente 1",
                  text: "Atendimento excelente e tudo bem explicado. Recomendo!",
                },
                {
                  name: "Cliente 2",
                  text: "Condições claras e processo rápido. Fiquei muito satisfeito(a).",
                },
                {
                  name: "Cliente 3",
                  text: "Fui atendido(a) pelo WhatsApp e resolveu rápido. Obrigado(a)!",
                },
              ].map((t, idx) => (
                <Card key={idx} className="rounded-3xl bg-white/95">
                  <CardHeader>
                    <CardTitle className="text-base">{t.name}</CardTitle>
                    <CardDescription>Cliente</CardDescription>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground">“{t.text}”</CardContent>
                </Card>
              ))}
            </div>
          </motion.div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto mt-14 max-w-6xl px-4 pb-16 md:mt-20">
          <motion.div variants={fade} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
            <h2 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">Dúvidas frequentes</h2>
            <p className="mt-2 text-blue-100/90">Respostas diretas para acelerar seu atendimento.</p>

            <div className="mt-6 grid gap-6 md:grid-cols-12">
              <div className="md:col-span-7">
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger>Quais documentos preciso enviar?</AccordionTrigger>
                    <AccordionContent>
                      Geralmente: RG/CNH, comprovante de renda e comprovante de residência (ex.: conta de luz). Em algumas modalidades, podemos solicitar extrato/holerite.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-2">
                    <AccordionTrigger>Quanto tempo leva a análise?</AccordionTrigger>
                    <AccordionContent>
                      Depende da modalidade e dos documentos. Em muitos casos, retornamos em até 1 dia útil.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-3">
                    <AccordionTrigger>A simulação já é uma proposta final?</AccordionTrigger>
                    <AccordionContent>
                      Não. A simulação é uma estimativa. A proposta final pode variar conforme análise, renda e regras do produto.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-4">
                    <AccordionTrigger>Beneficiário do Bolsa Família pode fazer empréstimo?</AccordionTrigger>
                    <AccordionContent>
                      Podemos avaliar opções quando há outra condição elegível (ex.: CLT ou INSS). Não realizamos desconto direto no benefício.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>

              <div className="md:col-span-5">
                <Card className="rounded-3xl bg-white/95">
                  <CardHeader>
                    <CardTitle className="text-base">Pronto para conversar?</CardTitle>
                    <CardDescription>Envie a simulação e receba orientação.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button asChild size="lg" className="w-full rounded-2xl bg-blue-600 text-white hover:bg-blue-700">
                      <a href={waLink} target="_blank" rel="noreferrer">
                        <MessageCircle className="mr-2 h-4 w-4" /> WhatsApp agora
                      </a>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      className="w-full rounded-2xl border-blue-200/40 bg-transparent text-blue-900 hover:bg-blue-50"
                    >
                      <a href="#contato">
                        <Phone className="mr-2 h-4 w-4" /> Ver contatos
                      </a>
                    </Button>
                    <div className="text-xs text-muted-foreground">Atendimento: {BRAND.hours}</div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Contato */}
        <section id="contato" className="border-t border-white/10 bg-white/95">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-12 md:items-start">
            <div className="md:col-span-7">
              <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Contato</h2>
              <p className="mt-2 text-muted-foreground">Fale com a gente e tire dúvidas antes de contratar.</p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <Card className="rounded-3xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base">
                      <Phone className="h-4 w-4" /> Telefone
                    </CardTitle>
                    <CardDescription>{BRAND.phoneDisplay}</CardDescription>
                  </CardHeader>
                </Card>
                <Card className="rounded-3xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base">
                      <Mail className="h-4 w-4" /> E-mail
                    </CardTitle>
                    <CardDescription>{BRAND.email}</CardDescription>
                  </CardHeader>
                </Card>
              </div>

              <Card className="mt-4 rounded-3xl">
                <CardHeader>
                  <CardTitle className="text-base">Endereço</CardTitle>
                  <CardDescription>{BRAND.address}</CardDescription>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge className="rounded-xl bg-blue-700 text-white">CNPJ: {BRAND.cnpj}</Badge>
                    <Badge className="rounded-xl bg-blue-700 text-white">Cidade: {BRAND.city}</Badge>
                    <Badge className="rounded-xl bg-blue-700 text-white">Horário: {BRAND.hours}</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="md:col-span-5">
              <Card className="rounded-3xl">
                <CardHeader>
                  <CardTitle className="text-base">Mensagem rápida</CardTitle>
                  <CardDescription>Preencha e envie no WhatsApp.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="space-y-2">
                    <Label>Nome</Label>
                    <Input value={name} onChange={(e) => setName(e.target.value)} className="rounded-2xl" />
                  </div>
                  <div className="space-y-2">
                    <Label>WhatsApp</Label>
                    <Input
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="rounded-2xl"
                      placeholder="(DDD) 9XXXX-XXXX"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Mensagem</Label>
                    <Textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="rounded-2xl"
                      placeholder="Me ajuda a escolher a melhor modalidade..."
                    />
                  </div>

                  <Button asChild size="lg" className="w-full rounded-2xl bg-blue-600 text-white hover:bg-blue-700">
                    <a href={waLink} target="_blank" rel="noreferrer">
                      Enviar no WhatsApp <ArrowRight className="ml-2 h-4 w-4" />
                    </a>
                  </Button>

                  <div className="text-xs text-muted-foreground">
                    Ao enviar, você concorda em ser contatado(a) para retorno sobre a solicitação.
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <footer className="border-t">
            <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 md:flex-row md:items-center md:justify-between">
              <div className="text-sm text-muted-foreground">
                © {new Date().getFullYear()} {BRAND.name}. Todos os direitos reservados.
              </div>
              <div className="text-xs text-muted-foreground">
                Aviso: esta página é informativa. Condições, taxas e prazos dependem de análise e do contrato.
              </div>
            </div>
          </footer>
        </section>
      </main>
    </div>
  );
}
