import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Clock, BookOpen, PenTool, CheckCircle2, Medal, ChevronRight, Scale, Sparkles, ShieldCheck, Mail } from "lucide-react";
import { SiInstagram, SiTelegram, SiWhatsapp } from "react-icons/si";

const HOTMART_LINKS = {
  mra4: "https://pay.hotmart.com/M105532348T",
  mra10: "https://pay.hotmart.com/E105549884C",
  fiscalGeral: "https://pay.hotmart.com/G105549365R",
  sefazCe: "https://pay.hotmart.com/G105549365R",
  sefazDf: "https://pay.hotmart.com/F105549700L",
};

// @ts-ignore
import logoImg from "@assets/WhatsApp_Image_2026-04-26_at_13.19.16_1777220443516.jpeg";
// @ts-ignore
import logoMark from "@/assets/images/logo-mark.png";
// @ts-ignore
import heroImg from "@/assets/images/hero.png";
// @ts-ignore
import reflectiveManImg from "@/assets/images/reflective-man.png";
// @ts-ignore
import sefazCeImg from "@/assets/images/sefaz-ce.png";
// @ts-ignore
import sefazDfImg from "@/assets/images/sefaz-df.png";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-secondary selection:bg-primary selection:text-white">
      {/* HEADER */}
      <header className="sticky top-0 z-50 w-full border-b border-secondary/10 bg-white/80 backdrop-blur-md">
        <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
          <a href="#" className="flex items-center gap-3" aria-label="Discursivas - Método Rota da Aprovação">
            <img
              src={logoMark}
              alt="Discursivas"
              className="h-14 md:h-16 w-auto object-contain"
            />
            <div className="flex flex-col leading-tight">
              <span className="font-serif text-xl md:text-2xl font-bold text-secondary tracking-tight">Discursivas</span>
              <span className="text-[0.6rem] md:text-[0.65rem] font-bold uppercase tracking-widest text-primary">Método Rota da Aprovação</span>
            </div>
          </a>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#planos" className="text-sm font-medium text-secondary/80 hover:text-primary transition-colors">Planos</a>
            <a href="#pacotes" className="text-sm font-medium text-secondary/80 hover:text-primary transition-colors">Pacotes</a>
            <a href="#como-funciona" className="text-sm font-medium text-secondary/80 hover:text-primary transition-colors">Como Funciona</a>
            <a href="#contato" className="text-sm font-medium text-secondary/80 hover:text-primary transition-colors">Contato</a>
          </nav>
          <Button className="btn-gold-shine hidden md:flex bg-primary text-secondary hover:bg-primary font-bold px-6 shadow-sm shadow-primary/30 transition-all hover:shadow-md hover:shadow-primary/40 active:scale-95" asChild>
            <a href="#planos">Começar Agora</a>
          </Button>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="relative overflow-hidden pt-16 md:pt-24 lg:pt-32 pb-20 md:pb-28">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="max-w-2xl"
              >
                <div className="inline-flex items-center rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-sm font-medium text-primary mb-6">
                  <Medal className="mr-2 h-4 w-4" />
                  Método Rota da Aprovação
                </div>
                <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] text-secondary mb-6">
                  Domine a Discursiva e <br/>
                  <span className="text-primary italic">Garanta sua Vaga no Concurso dos Sonhos</span>
                </h1>
                <p className="text-lg md:text-xl text-secondary/70 mb-8 leading-relaxed">
                  Correções profissionais, temas inéditos e feedback ponto a ponto no padrão das maiores bancas do país.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="btn-gold-shine bg-primary text-secondary hover:bg-primary text-lg font-bold h-14 px-8 shadow-lg shadow-primary/30 transition-all hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-1 group" asChild>
                    <a href="#planos">
                      Quero garantir minha vaga
                      <ChevronRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </a>
                  </Button>
                  <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-medium border-secondary/20 hover:bg-secondary/5 hover:text-secondary transition-all" asChild>
                    <a href="#como-funciona">Entender o Método</a>
                  </Button>
                </div>
                
                <div className="mt-10 flex items-center gap-4 text-sm text-secondary/60 font-medium">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="h-8 w-8 rounded-full border-2 border-white bg-secondary/10 flex items-center justify-center text-xs font-bold text-secondary">
                        <CheckCircle2 className="h-4 w-4 text-primary" />
                      </div>
                    ))}
                  </div>
                  <p>Correção individualizada por professores experientes</p>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                className="relative lg:ml-auto w-full max-w-lg aspect-[4/3] lg:aspect-square"
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-secondary to-secondary/80 rounded-2xl md:rounded-[2rem] transform rotate-3 opacity-10"></div>
                <div className="absolute inset-0 bg-primary rounded-2xl md:rounded-[2rem] transform -rotate-2 opacity-20"></div>
                <div className="absolute inset-0 rounded-2xl md:rounded-[2rem] overflow-hidden shadow-2xl border border-white/20">
                  <img 
                    src={heroImg} 
                    alt="Candidato estudando focado" 
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 via-transparent to-transparent"></div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* AUTORIDADE / TURMA DE LANÇAMENTO */}
        <section className="relative bg-secondary border-y border-primary/20">
          <div className="container mx-auto px-4 md:px-6 py-8 md:py-10">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 text-center md:text-left"
            >
              <div className="flex-shrink-0 inline-flex items-center gap-2 rounded-full bg-primary/15 border border-primary/30 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary">
                <Sparkles className="h-4 w-4" />
                Turma de Lançamento
              </div>
              <p className="text-base md:text-lg text-white/90 font-medium leading-relaxed max-w-3xl">
                Vagas limitadas para garantir um acompanhamento individualizado e profundo em cada correção.
              </p>
            </motion.div>
          </div>
        </section>

        {/* POR QUE TREINAR */}
        <section id="como-funciona" className="py-20 md:py-28 bg-secondary text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>
          
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-6">Você está realmente preparado para a discursiva?</h2>
              <p className="text-lg text-white/70 leading-relaxed">
                Muitos candidatos brilhantes nas provas objetivas falham na hora de escrever. O nervosismo, a falta de estrutura e o tempo curto são os maiores inimigos da aprovação.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="relative aspect-square max-w-md mx-auto md:mx-0 w-full"
              >
                <div className="absolute inset-0 rounded-full bg-primary/20 blur-3xl"></div>
                <div className="relative h-full w-full rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                  <img 
                    src={reflectiveManImg} 
                    alt="Homem reflexivo pensando na preparação" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>

              <div className="space-y-10">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="flex gap-5"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Falta de Tempo na Prova</h3>
                    <p className="text-white/70 leading-relaxed">O Método ensina a estruturar ideias rapidamente, eliminando bloqueios mentais e garantindo que você entregue o texto perfeito dentro do prazo.</p>
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="flex gap-5"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
                    <BookOpen className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Domínio do Conteúdo</h3>
                    <p className="text-white/70 leading-relaxed">Não basta saber a matéria, é preciso saber expô-la para o examinador. Focamos nos temas mais quentes e na linguagem técnica exigida pelas bancas.</p>
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="flex gap-5"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
                    <PenTool className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Estrutura Correta</h3>
                    <p className="text-white/70 leading-relaxed">Cada banca tem um padrão de correção. Nossas correções individualizadas apontam exatamente onde você perde pontos e como ajustar sua escrita.</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* PLANOS DE CORREÇÃO MENSAL */}
        <section id="planos" className="py-20 md:py-32 bg-gray-50 relative">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-xs font-bold uppercase tracking-widest text-primary mb-5">
                <PenTool className="h-4 w-4" />
                Planos de Correção
              </div>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-6">Escolha o ritmo da sua aprovação</h2>
              <p className="text-lg text-secondary/70 leading-relaxed">
                Acompanhamento mensal com correções cirúrgicas, feedback ponto a ponto e direcionamento no padrão das maiores bancas do país.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 lg:gap-10 max-w-5xl mx-auto">
              {/* MRA 4 - Básico */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5 }}
              >
                <Card className="relative h-full bg-white border border-secondary/10 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col group">
                  <div className="h-2 w-full bg-secondary/20 group-hover:bg-primary transition-colors"></div>
                  <div className="p-8 flex-grow flex flex-col">
                    <div className="mb-6">
                      <p className="text-xs font-bold text-secondary/50 uppercase tracking-widest mb-2">Plano Básico</p>
                      <h3 className="text-3xl font-bold text-secondary font-serif">MRA 4</h3>
                      <p className="text-sm text-secondary/60 font-medium mt-1">Constância semanal para evoluir sem pressão</p>
                    </div>

                    <div className="mb-8 flex items-baseline gap-2">
                      <span className="text-5xl font-black text-secondary">R$ 59,90</span>
                      <span className="text-base font-semibold text-secondary/60">/mês</span>
                    </div>

                    <ul className="space-y-4 mb-8 flex-grow">
                      <li className="flex items-start">
                        <CheckCircle2 className="h-5 w-5 text-primary mr-3 shrink-0 mt-0.5" />
                        <span className="text-secondary/80 font-medium">4 Redações por mês (1 por semana)</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle2 className="h-5 w-5 text-primary mr-3 shrink-0 mt-0.5" />
                        <span className="text-secondary/80 font-medium">Feedback detalhado em cada texto</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle2 className="h-5 w-5 text-primary mr-3 shrink-0 mt-0.5" />
                        <span className="text-secondary/80 font-medium">Pontuação no padrão oficial das bancas</span>
                      </li>
                    </ul>

                    <Button className="w-full bg-secondary text-white hover:bg-secondary/90 h-12 text-md font-bold transition-all shadow-md mt-auto active:scale-95" asChild>
                      <a href={HOTMART_LINKS.mra4} target="_blank" rel="noopener noreferrer">
                        Assinar MRA 4
                      </a>
                    </Button>
                  </div>
                </Card>
              </motion.div>

              {/* MRA 10 - Premium HIGHLIGHTED */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="md:-mt-6 md:mb-6"
              >
                <Card className="relative h-full bg-secondary border-primary/50 shadow-2xl shadow-primary/20 transition-all duration-300 overflow-hidden flex flex-col group z-10">
                  <div className="absolute top-0 right-0 bg-primary text-secondary text-xs font-black px-4 py-1.5 rounded-bl-lg z-20 uppercase tracking-widest shadow-md">
                    O Mais Procurado
                  </div>
                  <div className="h-2 w-full bg-primary"></div>
                  <div className="p-8 flex-grow flex flex-col">
                    <div className="mb-6">
                      <p className="text-xs font-bold text-primary uppercase tracking-widest mb-2">Plano Premium</p>
                      <h3 className="text-3xl font-bold text-white font-serif">MRA 10</h3>
                      <p className="text-sm text-white/70 font-medium mt-1">Imersão profunda para acelerar sua aprovação</p>
                    </div>

                    <div className="mb-8 flex items-baseline gap-2">
                      <span className="text-5xl font-black text-primary">R$ 109,90</span>
                      <span className="text-base font-semibold text-white/60">/mês</span>
                    </div>

                    <ul className="space-y-4 mb-8 flex-grow">
                      <li className="flex items-start">
                        <CheckCircle2 className="h-5 w-5 text-primary mr-3 shrink-0 mt-0.5" />
                        <span className="text-white/90 font-medium">10 Redações por mês (2 por semana + 2 bônus)</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle2 className="h-5 w-5 text-primary mr-3 shrink-0 mt-0.5" />
                        <span className="text-white/90 font-medium">Feedback profundo, ponto a ponto</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle2 className="h-5 w-5 text-primary mr-3 shrink-0 mt-0.5" />
                        <span className="text-white/90 font-medium">Suporte para evolução rápida</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle2 className="h-5 w-5 text-primary mr-3 shrink-0 mt-0.5" />
                        <span className="text-white/90 font-medium">Prioridade na fila de correção</span>
                      </li>
                    </ul>

                    <Button className="btn-gold-shine w-full bg-primary text-secondary hover:bg-primary h-14 text-lg font-bold transition-all shadow-lg hover:shadow-primary/40 mt-auto hover:-translate-y-1" asChild>
                      <a href={HOTMART_LINKS.mra10} target="_blank" rel="noopener noreferrer">
                        Assinar MRA 10
                      </a>
                    </Button>
                  </div>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>

        {/* PACOTES DE TEMAS */}
        <section id="pacotes" className="py-20 md:py-28 bg-white relative">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-14 md:mb-20">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-xs font-bold uppercase tracking-widest text-primary mb-5">
                <Scale className="h-4 w-4" />
                Pacotes de Temas
              </div>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-6">30 questões práticas para treinar com profundidade</h2>
              <p className="text-lg text-secondary/70 leading-relaxed">
                Pacotes avulsos com pagamento único — temas inéditos, peças técnicas e direcionamento por banca.
              </p>
              <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-bold text-primary">
                <Medal className="h-4 w-4" /> Cada pacote por R$ 59,90 — pagamento único
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
              {/* Área Fiscal Geral */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5 }}
              >
                <Card className="relative h-full bg-white border border-secondary/10 shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col group">
                  <div className="h-1.5 w-full bg-primary/40 group-hover:bg-primary transition-colors"></div>
                  <div className="p-7 flex-grow flex flex-col">
                    <div className="mb-5 flex items-center gap-3">
                      <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-secondary text-primary flex items-center justify-center shadow-md">
                        <Scale className="h-7 w-7" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-secondary font-serif leading-tight">Área Fiscal Geral</h3>
                        <p className="text-xs text-secondary/60 font-medium uppercase tracking-wider mt-0.5">Pacote único</p>
                      </div>
                    </div>

                    <div className="mb-6 flex items-baseline gap-2">
                      <span className="text-3xl font-black text-secondary">R$ 59,90</span>
                      <span className="text-xs font-semibold text-secondary/60">à vista</span>
                    </div>

                    <ul className="space-y-3 mb-7 flex-grow">
                      <li className="flex items-start text-sm">
                        <CheckCircle2 className="h-4 w-4 text-primary mr-2.5 shrink-0 mt-0.5" />
                        <span className="text-secondary/80 font-medium">30 temas inéditos da Área Fiscal</span>
                      </li>
                      <li className="flex items-start text-sm">
                        <CheckCircle2 className="h-4 w-4 text-primary mr-2.5 shrink-0 mt-0.5" />
                        <span className="text-secondary/80 font-medium">Peças técnicas no padrão das bancas</span>
                      </li>
                      <li className="flex items-start text-sm">
                        <CheckCircle2 className="h-4 w-4 text-primary mr-2.5 shrink-0 mt-0.5" />
                        <span className="text-secondary/80 font-medium">Material para baixar e treinar</span>
                      </li>
                    </ul>

                    <Button className="btn-gold-shine w-full bg-primary text-secondary hover:bg-primary h-12 font-bold transition-all shadow-md hover:shadow-primary/30 mt-auto" asChild>
                      <a href={HOTMART_LINKS.fiscalGeral} target="_blank" rel="noopener noreferrer">
                        Comprar pacote
                      </a>
                    </Button>
                  </div>
                </Card>
              </motion.div>

              {/* SEFAZ-CE */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <Card className="relative h-full bg-white border border-secondary/10 shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col group">
                  <div className="h-1.5 w-full bg-primary/40 group-hover:bg-primary transition-colors"></div>
                  <div className="p-7 flex-grow flex flex-col">
                    <div className="mb-5 flex items-center gap-3">
                      <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-white border border-secondary/15 p-1.5 flex items-center justify-center shadow-md">
                        <img src={sefazCeImg} alt="Brasão do Ceará" className="w-full h-full object-contain" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-secondary font-serif leading-tight">Especial SEFAZ-CE</h3>
                        <p className="text-xs text-secondary/60 font-medium uppercase tracking-wider mt-0.5">Pacote único</p>
                      </div>
                    </div>

                    <div className="mb-6 flex items-baseline gap-2">
                      <span className="text-3xl font-black text-secondary">R$ 59,90</span>
                      <span className="text-xs font-semibold text-secondary/60">à vista</span>
                    </div>

                    <ul className="space-y-3 mb-7 flex-grow">
                      <li className="flex items-start text-sm">
                        <CheckCircle2 className="h-4 w-4 text-primary mr-2.5 shrink-0 mt-0.5" />
                        <span className="text-secondary/80 font-medium">30 discursivas direcionadas para SEFAZ-CE</span>
                      </li>
                      <li className="flex items-start text-sm">
                        <CheckCircle2 className="h-4 w-4 text-primary mr-2.5 shrink-0 mt-0.5" />
                        <span className="text-secondary/80 font-medium">Espelhadas na banca examinadora</span>
                      </li>
                      <li className="flex items-start text-sm">
                        <CheckCircle2 className="h-4 w-4 text-primary mr-2.5 shrink-0 mt-0.5" />
                        <span className="text-secondary/80 font-medium">Temas inéditos e peças técnicas</span>
                      </li>
                    </ul>

                    <Button className="btn-gold-shine w-full bg-primary text-secondary hover:bg-primary h-12 font-bold transition-all shadow-md hover:shadow-primary/30 mt-auto" asChild>
                      <a href={HOTMART_LINKS.sefazCe} target="_blank" rel="noopener noreferrer">
                        Comprar pacote
                      </a>
                    </Button>
                  </div>
                </Card>
              </motion.div>

              {/* SEFAZ-DF */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <Card className="relative h-full bg-white border border-secondary/10 shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col group">
                  <div className="h-1.5 w-full bg-primary/40 group-hover:bg-primary transition-colors"></div>
                  <div className="p-7 flex-grow flex flex-col">
                    <div className="mb-5 flex items-center gap-3">
                      <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-white border border-secondary/15 p-1.5 flex items-center justify-center shadow-md">
                        <img src={sefazDfImg} alt="Brasão do Distrito Federal" className="w-full h-full object-contain" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-secondary font-serif leading-tight">Especial SEFAZ-DF</h3>
                        <p className="text-xs text-secondary/60 font-medium uppercase tracking-wider mt-0.5">Pacote único</p>
                      </div>
                    </div>

                    <div className="mb-6 flex items-baseline gap-2">
                      <span className="text-3xl font-black text-secondary">R$ 59,90</span>
                      <span className="text-xs font-semibold text-secondary/60">à vista</span>
                    </div>

                    <ul className="space-y-3 mb-7 flex-grow">
                      <li className="flex items-start text-sm">
                        <CheckCircle2 className="h-4 w-4 text-primary mr-2.5 shrink-0 mt-0.5" />
                        <span className="text-secondary/80 font-medium">30 discursivas direcionadas para SEFAZ-DF</span>
                      </li>
                      <li className="flex items-start text-sm">
                        <CheckCircle2 className="h-4 w-4 text-primary mr-2.5 shrink-0 mt-0.5" />
                        <span className="text-secondary/80 font-medium">Conteúdo focado na Área Fiscal</span>
                      </li>
                      <li className="flex items-start text-sm">
                        <CheckCircle2 className="h-4 w-4 text-primary mr-2.5 shrink-0 mt-0.5" />
                        <span className="text-secondary/80 font-medium">Simulados com rigor máximo</span>
                      </li>
                    </ul>

                    <Button className="btn-gold-shine w-full bg-primary text-secondary hover:bg-primary h-12 font-bold transition-all shadow-md hover:shadow-primary/30 mt-auto" asChild>
                      <a href={HOTMART_LINKS.sefazDf} target="_blank" rel="noopener noreferrer">
                        Comprar pacote
                      </a>
                    </Button>
                  </div>
                </Card>
              </motion.div>
            </div>

            <div className="mt-12 flex items-center justify-center gap-2 text-sm text-secondary/60">
              <ShieldCheck className="h-4 w-4 text-primary" />
              <span className="font-medium">Pagamento seguro processado pela Hotmart</span>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-20 md:py-28 bg-gray-50 border-t border-secondary/10">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-xs font-bold uppercase tracking-widest text-primary mb-5">
                <Sparkles className="h-4 w-4" />
                Perguntas Frequentes
              </div>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-6">Tire suas dúvidas antes de começar</h2>
              <p className="text-lg text-secondary/70 leading-relaxed">
                Reunimos as perguntas mais comuns dos candidatos para você decidir com tranquilidade.
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
              className="max-w-3xl mx-auto space-y-4"
            >
              {[
                {
                  q: "Em quanto tempo recebo a correção da minha redação?",
                  a: "As correções são devolvidas em até 72 horas úteis após o envio. Quem está no plano MRA 10 tem prioridade na fila de correção.",
                },
                {
                  q: "Como envio minha redação para correção?",
                  a: "Todas as instruções de envio estão dentro do material entregue após a contratação, com o passo a passo completo para mandar sua redação. Você pode enviá-la digitada ou em foto/PDF do manuscrito — exatamente como fará na prova.",
                },
                {
                  q: "Quem corrige as redações?",
                  a: "Professores experientes em discursivas para concursos públicos, com domínio dos critérios das principais bancas (Cebraspe, FGV, FCC, Vunesp e outras). Cada correção é individualizada, com feedback ponto a ponto.",
                },
                {
                  q: "Os planos mensais renovam automaticamente?",
                  a: "Não. O pagamento é único e o plano mensal tem validade de 30 dias a partir da contratação, sem renovação automática e sem cobranças recorrentes. Além disso, os materiais são atualizados sempre que sai o edital do concurso, para que você treine com temas alinhados à banca e à prova mais atual.",
                },
                {
                  q: "Os pacotes de temas têm prazo de acesso?",
                  a: "Sim. Os pacotes de 30 questões (Área Fiscal Geral, SEFAZ-CE e SEFAZ-DF) são pagamento único e ficam disponíveis por 30 dias a partir da contratação, tempo suficiente para você baixar, treinar e enviar suas redações para correção.",
                },
                {
                  q: "Posso pedir reembolso?",
                  a: "Sim. Pela política da Hotmart, você tem até 7 dias após a compra para solicitar reembolso integral, sem precisar justificar.",
                },
                {
                  q: "Qual a diferença entre o MRA 4 e o MRA 10?",
                  a: "O MRA 4 oferece 4 redações por mês (1 por semana) — ideal para quem quer constância sem sobrecarga. O MRA 10 oferece 10 redações por mês (2 por semana + 2 bônus), feedback mais profundo e prioridade de correção, para quem busca evolução acelerada.",
                },
              ].map((item, i) => (
                <details
                  key={i}
                  className="group bg-white rounded-xl border border-secondary/10 shadow-sm hover:shadow-md transition-shadow overflow-hidden"
                >
                  <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-6 py-5 text-secondary font-semibold text-base md:text-lg">
                    <span className="flex-1">{item.q}</span>
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center transition-transform group-open:rotate-45">
                      <span className="text-xl leading-none font-light">+</span>
                    </span>
                  </summary>
                  <div className="px-6 pb-6 -mt-1 text-secondary/75 leading-relaxed">
                    {item.a}
                  </div>
                </details>
              ))}
            </motion.div>
          </div>
        </section>

        {/* COMECE A TREINAR GRÁTIS */}
        <section id="contato" className="py-24 border-t border-secondary/10 relative overflow-hidden bg-white">
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="bg-secondary text-white rounded-3xl p-8 md:p-16 text-center max-w-4xl mx-auto shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
              
              <h2 className="font-serif text-3xl md:text-5xl font-bold mb-6 relative z-10">Comece a Treinar Grátis!</h2>
              <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto relative z-10 leading-relaxed">
                Entre no nosso Telegram para receber temas gratuitos toda semana, materiais de apoio e dicas exclusivas diretamente do professor.
              </p>
              
              <div className="flex flex-col sm:flex-row justify-center gap-6 relative z-10">
                <Button size="lg" className="bg-[#0088cc] hover:bg-[#0077b3] text-white border-0 h-16 px-8 text-lg rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all group" asChild>
                  <a href="https://t.me/afocomentadooficial" target="_blank" rel="noopener noreferrer">
                    <SiTelegram className="mr-3 w-6 h-6 group-hover:scale-110 transition-transform" />
                    Entrar no Grupo do Telegram
                  </a>
                </Button>
                
                <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 border-white/20 text-white h-16 px-8 text-lg rounded-xl backdrop-blur-sm transition-all group" asChild>
                  <a href="https://instagram.com/discursivasmra" target="_blank" rel="noopener noreferrer">
                    <SiInstagram className="mr-3 w-6 h-6 group-hover:scale-110 transition-transform" />
                    Seguir @discursivasmra
                  </a>
                </Button>
              </div>

              <div className="mt-12 pt-10 border-t border-white/10 relative z-10">
                <p className="text-sm font-bold uppercase tracking-widest text-primary mb-6">Fale direto com a gente</p>
                <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6">
                  <a
                    href="https://wa.me/5561982288445"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-3 rounded-xl bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/40 px-5 py-3 text-white transition-all hover:-translate-y-0.5"
                  >
                    <SiWhatsapp className="w-5 h-5 text-[#25D366] group-hover:scale-110 transition-transform" />
                    <div className="text-left leading-tight">
                      <div className="text-[0.65rem] font-bold uppercase tracking-widest text-white/60">WhatsApp</div>
                      <div className="text-base font-semibold">(61) 98228-8445</div>
                    </div>
                  </a>

                  <a
                    href="mailto:mradiscursivas@gmail.com"
                    className="group inline-flex items-center gap-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 px-5 py-3 text-white transition-all hover:-translate-y-0.5"
                  >
                    <Mail className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
                    <div className="text-left leading-tight">
                      <div className="text-[0.65rem] font-bold uppercase tracking-widest text-white/60">E-mail</div>
                      <div className="text-base font-semibold">mradiscursivas@gmail.com</div>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-secondary text-white/60 py-12 border-t border-white/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-white p-1.5 shadow-md shadow-black/20">
                <img
                  src={logoImg}
                  alt="Logotipo Discursivas - Método Rota da Aprovação"
                  className="h-14 w-14 object-contain"
                />
              </div>
              <div className="flex flex-col items-start leading-tight">
                <span className="font-serif text-2xl font-bold text-white tracking-tight">Discursivas</span>
                <span className="text-[0.65rem] font-bold uppercase tracking-widest text-primary">Método Rota da Aprovação</span>
              </div>
            </div>
            
            <div className="text-center md:text-right">
              <p className="text-sm font-medium mb-2 text-white/90">Por Giulio Cercato — Empresa Familiar</p>
              <p className="text-xs opacity-70">&copy; {new Date().getFullYear()} Método Rota da Aprovação. Todos os direitos reservados.</p>
            </div>
            
            <div className="flex gap-4">
              <a href="https://instagram.com/discursivasmra" target="_blank" rel="noopener noreferrer" aria-label="Instagram @discursivasmra" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-secondary transition-colors">
                <SiInstagram className="w-5 h-5" />
              </a>
              <a href="https://t.me/afocomentadooficial" target="_blank" rel="noopener noreferrer" aria-label="Telegram" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#0088cc] hover:text-white transition-colors">
                <SiTelegram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}