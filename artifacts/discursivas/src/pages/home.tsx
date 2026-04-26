import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Clock, BookOpen, PenTool, CheckCircle2, Medal, ChevronRight } from "lucide-react";
import { SiInstagram, SiTelegram } from "react-icons/si";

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
            <a href="#como-funciona" className="text-sm font-medium text-secondary/80 hover:text-primary transition-colors">Como Funciona</a>
            <a href="#contato" className="text-sm font-medium text-secondary/80 hover:text-primary transition-colors">Contato</a>
          </nav>
          <Button className="hidden md:flex bg-primary text-white hover:bg-primary/90 font-semibold px-6 shadow-sm shadow-primary/20 transition-all hover:shadow-md hover:shadow-primary/30 active:scale-95" asChild>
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
                  Sua vaga decidida nos detalhes
                </div>
                <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] text-secondary mb-6">
                  Aprovação em Concursos: <br/>
                  <span className="text-primary italic">Sua Discursiva é o Diferencial!</span>
                </h1>
                <p className="text-lg md:text-xl text-secondary/70 mb-8 leading-relaxed">
                  A prova objetiva te coloca no jogo. A discursiva decide quem entra. Domine a técnica, aprofunde o conteúdo e garanta sua nomeação com quem já guiou dezenas de candidatos à aprovação.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="bg-primary text-white hover:bg-primary/90 text-lg font-semibold h-14 px-8 shadow-lg shadow-primary/20 transition-all hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-1 group" asChild>
                    <a href="#planos">
                      Garantir Vaga Agora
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
                  <p>Junte-se a dezenas de alunos aprovados</p>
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

        {/* PLANOS (CENTERPIECE) */}
        <section id="planos" className="py-20 md:py-32 bg-gray-50 relative">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-6">Escolha o seu caminho para a aprovação</h2>
              <p className="text-lg text-secondary/70 leading-relaxed">
                Correções cirúrgicas, feedback em áudio e texto, e direcionamento focado na sua banca.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 lg:gap-10 max-w-6xl mx-auto">
              {/* Card A */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5 }}
              >
                <Card className="relative h-full bg-white border border-secondary/10 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col group">
                  <div className="h-2 w-full bg-secondary/20 group-hover:bg-primary transition-colors"></div>
                  <div className="p-8 flex-grow flex flex-col">
                    <div className="mb-6 flex justify-between items-start">
                      <div>
                        <h3 className="text-2xl font-bold text-secondary font-serif mb-2">Plano Mensal Geral</h3>
                        <p className="text-sm text-secondary/60 font-medium uppercase tracking-wider">Preparação Contínua</p>
                      </div>
                    </div>
                    
                    <div className="mb-8 flex justify-center">
                      <div className="relative inline-flex items-center justify-center w-32 h-32 rounded-full border-4 border-primary bg-primary/5 text-secondary shadow-[0_0_20px_rgba(212,175,55,0.3)]">
                        <div className="text-center">
                          <span className="block text-xs font-bold text-primary mb-1">APENAS</span>
                          <span className="block text-xl font-black">R$ 109,90</span>
                          <span className="block text-xs font-bold text-secondary/60">/mês</span>
                        </div>
                      </div>
                    </div>

                    <ul className="space-y-4 mb-8 flex-grow">
                      <li className="flex items-start">
                        <CheckCircle2 className="h-5 w-5 text-primary mr-3 shrink-0 mt-0.5" />
                        <span className="text-secondary/80 font-medium">10 Redações Completas Corrigidas</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle2 className="h-5 w-5 text-primary mr-3 shrink-0 mt-0.5" />
                        <span className="text-secondary/80 font-medium">Feedback detalhado e individualizado</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle2 className="h-5 w-5 text-primary mr-3 shrink-0 mt-0.5" />
                        <span className="text-secondary/80 font-medium">Análise de estrutura e conteúdo</span>
                      </li>
                    </ul>

                    <Button className="w-full bg-secondary text-white hover:bg-secondary/90 h-12 text-md font-bold transition-all shadow-md mt-auto">
                      Comprar Plano Mensal
                    </Button>
                  </div>
                </Card>
              </motion.div>

              {/* Card B - Highlighted */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="md:-mt-6 md:mb-6"
              >
                <Card className="relative h-full bg-secondary border-primary/50 shadow-2xl shadow-primary/20 transition-all duration-300 overflow-hidden flex flex-col group z-10">
                  <div className="absolute top-0 right-0 bg-primary text-secondary text-xs font-bold px-4 py-1 rounded-bl-lg z-20 uppercase tracking-widest">
                    Mais Procurado
                  </div>
                  <div className="h-2 w-full bg-primary"></div>
                  <div className="p-8 flex-grow flex flex-col">
                    <div className="mb-6">
                      <h3 className="text-2xl font-bold text-white font-serif mb-2">Pacote Especial SEFAZ-CE</h3>
                      <p className="text-sm text-primary font-medium uppercase tracking-wider">Foco Total na Área Fiscal</p>
                    </div>
                    
                    <div className="mb-8 flex justify-center">
                      <div className="w-28 h-28 p-2 bg-white/10 rounded-full backdrop-blur-sm border border-white/20 flex items-center justify-center">
                        <img src={sefazCeImg} alt="Brasão do Ceará" className="w-20 h-20 object-contain drop-shadow-md" />
                      </div>
                    </div>

                    <ul className="space-y-4 mb-8 flex-grow">
                      <li className="flex items-start">
                        <CheckCircle2 className="h-5 w-5 text-primary mr-3 shrink-0 mt-0.5" />
                        <span className="text-white/90 font-medium">30 Discursivas Direcionadas</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle2 className="h-5 w-5 text-primary mr-3 shrink-0 mt-0.5" />
                        <span className="text-white/90 font-medium">Temas inéditos e Peças Técnicas</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle2 className="h-5 w-5 text-primary mr-3 shrink-0 mt-0.5" />
                        <span className="text-white/90 font-medium">Correção espelhada na banca examinadora</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle2 className="h-5 w-5 text-primary mr-3 shrink-0 mt-0.5" />
                        <span className="text-white/90 font-medium">Prioridade de atendimento</span>
                      </li>
                    </ul>

                    <Button className="w-full bg-primary text-secondary hover:bg-primary/90 h-14 text-lg font-bold transition-all shadow-lg hover:shadow-primary/30 mt-auto hover:-translate-y-1">
                      Garantir Pacote SEFAZ-CE
                    </Button>
                  </div>
                </Card>
              </motion.div>

              {/* Card C - Highlighted */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="md:-mt-6 md:mb-6"
              >
                <Card className="relative h-full bg-secondary border-primary/50 shadow-2xl shadow-primary/20 transition-all duration-300 overflow-hidden flex flex-col group z-10">
                  <div className="absolute top-0 right-0 bg-primary/20 text-primary text-xs font-bold px-4 py-1 rounded-bl-lg z-20 uppercase tracking-widest border-b border-l border-primary/30">
                    Especializado
                  </div>
                  <div className="h-2 w-full bg-primary"></div>
                  <div className="p-8 flex-grow flex flex-col">
                    <div className="mb-6">
                      <h3 className="text-2xl font-bold text-white font-serif mb-2">Pacote Especial SEFAZ-DF</h3>
                      <p className="text-sm text-primary font-medium uppercase tracking-wider">Foco Total na Área Fiscal</p>
                    </div>
                    
                    <div className="mb-8 flex justify-center">
                      <div className="w-28 h-28 p-2 bg-white/10 rounded-full backdrop-blur-sm border border-white/20 flex items-center justify-center">
                        <img src={sefazDfImg} alt="Brasão do Distrito Federal" className="w-20 h-20 object-contain drop-shadow-md" />
                      </div>
                    </div>

                    <ul className="space-y-4 mb-8 flex-grow">
                      <li className="flex items-start">
                        <CheckCircle2 className="h-5 w-5 text-primary mr-3 shrink-0 mt-0.5" />
                        <span className="text-white/90 font-medium">30 Discursivas Direcionadas</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle2 className="h-5 w-5 text-primary mr-3 shrink-0 mt-0.5" />
                        <span className="text-white/90 font-medium">Conteúdo focado na Área Fiscal</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle2 className="h-5 w-5 text-primary mr-3 shrink-0 mt-0.5" />
                        <span className="text-white/90 font-medium">Simulados com rigor máximo</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle2 className="h-5 w-5 text-primary mr-3 shrink-0 mt-0.5" />
                        <span className="text-white/90 font-medium">Prioridade de atendimento</span>
                      </li>
                    </ul>

                    <Button className="w-full bg-primary text-secondary hover:bg-primary/90 h-14 text-lg font-bold transition-all shadow-lg hover:shadow-primary/30 mt-auto hover:-translate-y-1">
                      Garantir Pacote SEFAZ-DF
                    </Button>
                  </div>
                </Card>
              </motion.div>

            </div>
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
                <Button size="lg" className="bg-[#0088cc] hover:bg-[#0077b3] text-white border-0 h-16 px-8 text-lg rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all group">
                  <SiTelegram className="mr-3 w-6 h-6 group-hover:scale-110 transition-transform" />
                  Entrar no Grupo do Telegram
                </Button>
                
                <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 border-white/20 text-white h-16 px-8 text-lg rounded-xl backdrop-blur-sm transition-all group">
                  <SiInstagram className="mr-3 w-6 h-6 group-hover:scale-110 transition-transform" />
                  Seguir @discursivasmra
                </Button>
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
              <p className="text-sm font-medium mb-2">By Giulio Cercato - Family Business</p>
              <p className="text-xs opacity-70">&copy; {new Date().getFullYear()} Método Rota da Aprovação. Todos os direitos reservados.</p>
            </div>
            
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-secondary transition-colors">
                <SiInstagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#0088cc] hover:text-white transition-colors">
                <SiTelegram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}