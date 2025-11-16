import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check, X } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import testimonial1 from "@/assets/testimonial-1.jpg";
import testimonial2 from "@/assets/testimonial-2.jpg";
import testimonial3 from "@/assets/testimonial-3.jpg";

const SalesPage = () => {
  const [revealed, setRevealed] = useState(false);

  const handleReveal = () => {
    setRevealed(true);
    setTimeout(() => {
      document.getElementById("content")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const scrollToPricing = () => {
    document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section - Initial Challenge */}
      <section className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
        <div className="max-w-4xl w-full text-center space-y-8">
          <h1 className="text-5xl md:text-7xl font-black text-primary uppercase leading-tight">
            Desafio de<br />Transformação
          </h1>
          
          <div className="border-2 border-primary p-8 md:p-12">
            <p className="text-xl md:text-2xl font-bold mb-6">
              Que Arranca Você do Ciclo de Procrastinação e TE BOTA NO FUNDO da sua JORNADA
            </p>
            
            <p className="text-lg mb-8 text-muted-foreground">
              Você vai aplicar as 10 lições milenares de gigantes que venceram o impossível e transformar completamente sua mentalidade em apenas 7 dias.
            </p>
            
            <Button 
              onClick={handleReveal}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg px-12 py-6 uppercase"
            >
              {revealed ? "↓ Continue Lendo ↓" : "Tenho Coragem de Descobrir a Verdade"}
            </Button>
          </div>
        </div>
      </section>

      {/* Main Content - Revealed After Click */}
      {revealed && (
        <div id="content" className="animate-fade-in">
          {/* Section: O que NÃO vai aprender */}
          <section className="py-16 px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-black text-primary mb-8 uppercase text-center">
                Você NÃO vai aprender:
              </h2>
              
              <div className="border-2 border-primary p-8 space-y-6">
                <p className="text-xl">
                  <span className="font-bold">VOCÊ NÃO VAI APRENDER:</span> Viver no modo piloto automático
                </p>
                
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <X className="text-primary flex-shrink-0 w-6 h-6" />
                    <p>Como continuar sendo refém da procrastinação e da falta de foco</p>
                  </div>
                  <div className="flex gap-4">
                    <X className="text-primary flex-shrink-0 w-6 h-6" />
                    <p>Técnicas rasas de motivação que duram apenas 48 horas</p>
                  </div>
                  <div className="flex gap-4">
                    <X className="text-primary flex-shrink-0 w-6 h-6" />
                    <p>Teorias complexas sem aplicação prática</p>
                  </div>
                  <div className="flex gap-4">
                    <X className="text-primary flex-shrink-0 w-6 h-6" />
                    <p>Fórmulas mágicas que prometem resultados sem esforço</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section: Por que essa merda existe */}
          <section className="py-16 px-4 bg-secondary">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-black text-primary mb-8 uppercase text-center">
                Por que isso existe?
              </h2>
              
              <div className="space-y-6 text-lg">
                <p className="font-bold text-xl">
                  Essa transformação está sendo entregue porque:
                </p>
                
                <p>
                  É muito fácil viver no CONFORTO DA MEDIOCRIDADE. Viver fazendo o mínimo, adiando seus objetivos, culpando as circunstâncias.
                </p>
                
                <p>
                  Mas sabe o que acontece? <span className="text-primary font-bold">VOCÊ MORRE SEM REALIZAR SEU POTENCIAL.</span>
                </p>
                
                <div className="border-l-4 border-primary pl-6 my-8">
                  <p className="italic text-xl">
                    "Não há nada mais triste do que uma pessoa com potencial que nunca foi explorado."
                  </p>
                </div>
                
                <p>
                  Este material não é para quem quer respostas fáceis. É para quem está pronto para enfrentar seus gigantes internos e externos.
                </p>
              </div>
            </div>
          </section>

          {/* Section: Sintomas */}
          <section className="py-16 px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-black text-primary mb-8 uppercase text-center">
                Sintomas de uma<br />Jornada Perdida
              </h2>
              
              <div className="border-2 border-primary p-8">
                <p className="text-xl font-bold mb-6">
                  Você provavelmente experimenta ALGUNS (ou todos) desses sintomas:
                </p>
                
                <div className="space-y-4">
                  {[
                    "Você sabe o que precisa fazer, mas não faz",
                    "Fica horas rolando o feed, mas não consegue 30 minutos para seus objetivos",
                    "Começa vários projetos mas não termina nenhum",
                    "Sente que está preso no mesmo lugar há meses (ou anos)",
                    "Tem medo de assumir riscos e sair da zona de conforto",
                    "Procrastina decisões importantes constantemente"
                  ].map((symptom, index) => (
                    <div key={index} className="flex gap-4 items-start">
                      <div className="w-2 h-2 bg-primary mt-2 flex-shrink-0" />
                      <p className="text-lg">{symptom}</p>
                    </div>
                  ))}
                </div>
                
                <p className="text-primary font-bold text-xl mt-8 text-center">
                  E A CULPA NÃO É SUA.
                </p>
              </div>
            </div>
          </section>

          {/* Section: O que vem por aí */}
          <section className="py-16 px-4 bg-secondary">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-black text-primary mb-8 uppercase text-center">
                O Que Vem Por Aí
              </h2>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="border-2 border-primary p-6 space-y-4">
                  <div className="flex items-center gap-3 mb-4">
                    <X className="text-primary w-8 h-8" />
                    <h3 className="text-2xl font-black uppercase">Sem Isso</h3>
                  </div>
                  <ul className="space-y-3">
                    <li>→ Mais 6 meses na mesma</li>
                    <li>→ Objetivos adiados</li>
                    <li>→ Potencial desperdiçado</li>
                    <li>→ Arrependimento futuro</li>
                    <li>→ Vida no piloto automático</li>
                  </ul>
                </div>
                
                <div className="border-2 border-primary p-6 space-y-4 bg-primary/10">
                  <div className="flex items-center gap-3 mb-4">
                    <Check className="text-primary w-8 h-8" />
                    <h3 className="text-2xl font-black uppercase">Com Isso</h3>
                  </div>
                  <ul className="space-y-3">
                    <li>→ Clareza sobre seu propósito</li>
                    <li>→ Coragem para agir</li>
                    <li>→ Disciplina inabalável</li>
                    <li>→ Resiliência testada</li>
                    <li>→ Vida com significado</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Section: O que você vai descobrir */}
          <section className="py-16 px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-black text-primary mb-12 uppercase text-center">
                As 10 Lições que Você<br />Vai Dominar
              </h2>
              
              <div className="space-y-6">
                {[
                  {
                    title: "A Visão Que Venceu a Água",
                    desc: "O poder do planejamento estratégico no caos total"
                  },
                  {
                    title: "O Coração Quebrou o Silêncio",
                    desc: "Como superar adversidades com coragem inabalável"
                  },
                  {
                    title: "A Prova de Fogo",
                    desc: "Resiliência e integridade sob pressão extrema"
                  },
                  {
                    title: "A Força do Pastor",
                    desc: "Liderança contra o gigante da sua vida"
                  },
                  {
                    title: "A Longa Marcha pela Liberdade",
                    desc: "Negociação e persistência contra o sistema"
                  },
                  {
                    title: "O Xadrez do Palácio",
                    desc: "Estratégia e influência em alta pressão"
                  },
                  {
                    title: "A Última Lição de Paciência",
                    desc: "Resiliência em meio à perda total"
                  },
                  {
                    title: "O Poder da Lealdade",
                    desc: "Construindo um futuro do zero"
                  },
                  {
                    title: "O Mestre da Sabedoria Prática",
                    desc: "O código da prosperidade revelado"
                  },
                  {
                    title: "A Missão Inabalável",
                    desc: "Foco e entrega apesar dos obstáculos"
                  }
                ].map((lesson, index) => (
                  <div key={index} className="border-l-4 border-primary pl-6 py-4">
                    <h3 className="text-xl font-bold text-primary mb-2">
                      {index + 1}. {lesson.title}
                    </h3>
                    <p className="text-muted-foreground">{lesson.desc}</p>
                  </div>
                ))}
              </div>
              
              <div className="mt-12 text-center border-2 border-primary p-8">
                <p className="text-2xl font-bold mb-4">
                  E a aplicação prática de cada uma delas
                </p>
                <p className="text-lg text-muted-foreground">
                  Não é teoria. São ferramentas práticas para usar HOJE na sua vida.
                </p>
              </div>
            </div>
          </section>

          {/* Section: Resultados */}
          <section className="py-16 px-4 bg-secondary">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-black text-primary mb-12 uppercase text-center">
                Pessoas Que Aplicaram<br />a Metodologia
              </h2>
              
              <div className="flex justify-center">
                <Carousel className="w-full max-w-md">
                  <CarouselContent>
                    <CarouselItem>
                      <div className="p-4">
                        <img 
                          src={testimonial1} 
                          alt="Depoimento de cliente satisfeito" 
                          className="w-full h-auto rounded-lg shadow-lg"
                        />
                      </div>
                    </CarouselItem>
                    <CarouselItem>
                      <div className="p-4">
                        <img 
                          src={testimonial2} 
                          alt="Depoimento de cliente satisfeito" 
                          className="w-full h-auto rounded-lg shadow-lg"
                        />
                      </div>
                    </CarouselItem>
                    <CarouselItem>
                      <div className="p-4">
                        <img 
                          src={testimonial3} 
                          alt="Depoimento de cliente satisfeito" 
                          className="w-full h-auto rounded-lg shadow-lg"
                        />
                      </div>
                    </CarouselItem>
                  </CarouselContent>
                  <CarouselPrevious />
                  <CarouselNext />
                </Carousel>
              </div>
            </div>
          </section>

          {/* Pricing Section */}
          <section id="pricing" className="py-16 px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-black text-primary mb-4 uppercase text-center">
                Escolha Sua Jornada
              </h2>
              
              <p className="text-center text-xl mb-12 text-muted-foreground">
                Você tem 2 opções
              </p>
              
              <div className="grid md:grid-cols-2 gap-8">
                {/* Package 1 */}
                <div className="border-2 border-muted p-8">
                  <div className="mb-6">
                    <h3 className="text-2xl font-black uppercase mb-2">Versão Essencial</h3>
                    <p className="text-muted-foreground">Para quem quer começar</p>
                  </div>
                  
                  <div className="mb-8">
                    <div className="text-5xl font-black mb-2">
                      R$ 19,99
                    </div>
                    <p className="text-sm text-muted-foreground">Pagamento único</p>
                  </div>
                  
                  <div className="space-y-4 mb-8">
                    <div className="flex gap-3">
                      <Check className="text-primary flex-shrink-0 w-5 h-5 mt-1" />
                      <p>Jornada de Gigantes completo</p>
                    </div>
                    <div className="flex gap-3">
                      <Check className="text-primary flex-shrink-0 w-5 h-5 mt-1" />
                      <p>10 lições milenares de superação</p>
                    </div>
                    <div className="flex gap-3">
                      <Check className="text-primary flex-shrink-0 w-5 h-5 mt-1" />
                      <p>Aplicações práticas detalhadas</p>
                    </div>
                    <div className="flex gap-3">
                      <Check className="text-primary flex-shrink-0 w-5 h-5 mt-1" />
                      <p>Acesso imediato e vitalício</p>
                    </div>
                  </div>
                  
                  <Button 
                    onClick={() => window.open('https://pay.kirvano.com/4ab614ab-9cc2-491a-8dc1-aa9e96f8134c', '_blank')}
                    className="w-full bg-muted hover:bg-muted/80 text-foreground font-bold py-6 text-lg uppercase"
                  >
                    Quero Começar Agora
                  </Button>
                </div>
                
                {/* Package 2 - Featured */}
                <div className="border-4 border-primary p-8 relative">
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-primary px-6 py-2">
                    <span className="font-black uppercase text-sm">Mais Vendido</span>
                  </div>
                  
                  <div className="mb-6">
                    <h3 className="text-2xl font-black uppercase mb-2 text-primary">Versão Completa</h3>
                    <p className="text-muted-foreground">Transformação total</p>
                  </div>
                  
                  <div className="mb-8">
                    <div className="text-5xl font-black text-primary mb-2">
                      R$ 37,90
                    </div>
                    <p className="text-sm text-muted-foreground">Pagamento único</p>
                  </div>
                  
                  <div className="space-y-4 mb-8">
                    <div className="flex gap-3">
                      <Check className="text-primary flex-shrink-0 w-5 h-5 mt-1" />
                      <p className="font-bold">Tudo da Versão Essencial +</p>
                    </div>
                    <div className="flex gap-3">
                      <Check className="text-primary flex-shrink-0 w-5 h-5 mt-1" />
                      <p className="font-bold">Bônus #1: 7 Maneiras pra Curar a Ansiedade</p>
                    </div>
                    <div className="flex gap-3">
                      <Check className="text-primary flex-shrink-0 w-5 h-5 mt-1" />
                      <p className="font-bold">Bônus #2: Acorde Agora</p>
                    </div>
                    <div className="flex gap-3">
                      <Check className="text-primary flex-shrink-0 w-5 h-5 mt-1" />
                      <p className="font-bold">Bônus #3: Lidar com o Estresse no Século XXI</p>
                    </div>
                    <div className="flex gap-3">
                      <Check className="text-primary flex-shrink-0 w-5 h-5 mt-1" />
                      <p>Suporte prioritário</p>
                    </div>
                    <div className="flex gap-3">
                      <Check className="text-primary flex-shrink-0 w-5 h-5 mt-1" />
                      <p>Atualizações gratuitas</p>
                    </div>
                  </div>
                  
                  <Button 
                    onClick={() => window.open('https://pay.kirvano.com/ea7c4bb2-d097-4d13-87bc-af3e8637b5e3', '_blank')}
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-6 text-lg uppercase"
                  >
                    Garantir Minha Vaga Agora
                  </Button>
                </div>
              </div>
              
              <div className="mt-12 text-center border-2 border-primary p-6">
                <p className="text-xl font-bold mb-2">
                  ⚡ OFERTA POR TEMPO LIMITADO ⚡
                </p>
                <p className="text-muted-foreground">
                  O preço pode aumentar a qualquer momento
                </p>
              </div>
            </div>
          </section>

          {/* Guarantee */}
          <section className="py-16 px-4 bg-secondary">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl font-black text-primary mb-8 uppercase">
                Garantia Incondicional<br />de 7 Dias
              </h2>
              
              <div className="border-2 border-primary p-8">
                <p className="text-xl mb-6">
                  Se por qualquer motivo você não gostar do conteúdo, basta enviar um email em até 7 dias e devolvemos 100% do seu investimento.
                </p>
                
                <p className="text-2xl font-bold text-primary">
                  SEM PERGUNTAS. SEM BUROCRACIA.
                </p>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="py-16 px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-black text-primary mb-12 uppercase text-center">
                Perguntas que Você Tem
              </h2>
              
              <div className="space-y-6">
                {[
                  {
                    q: "É só teoria ou tem conteúdo prático?",
                    a: "Cada lição tem aplicação prática detalhada. Você vai saber EXATAMENTE o que fazer."
                  },
                  {
                    q: "Preciso de muito tempo para aplicar?",
                    a: "Não. Cada lição pode ser aplicada no seu dia a dia, começando hoje mesmo."
                  },
                  {
                    q: "Funciona para qualquer área da vida?",
                    a: "Sim. As lições são universais: carreira, relacionamentos, finanças, saúde mental."
                  },
                  {
                    q: "Como recebo o material?",
                    a: "Imediatamente após a compra, você recebe o acesso por email."
                  },
                  {
                    q: "E se eu não gostar?",
                    a: "7 dias de garantia total. Não gostou? Devolvemos seu dinheiro."
                  }
                ].map((faq, index) => (
                  <div key={index} className="border-l-4 border-primary pl-6 py-4">
                    <h3 className="text-xl font-bold mb-2">{faq.q}</h3>
                    <p className="text-muted-foreground">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Final CTA */}
          <section className="py-16 px-4 bg-primary text-primary-foreground">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl md:text-6xl font-black mb-6 uppercase">
                A Escolha É Sua
              </h2>
              
              <p className="text-2xl mb-8">
                Continuar na mesma ou iniciar sua jornada de transformação HOJE.
              </p>
              
              <Button 
                onClick={scrollToPricing}
                className="bg-background text-foreground hover:bg-background/90 font-bold py-6 px-12 text-lg uppercase"
              >
                Sim, Eu Quero Transformar Minha Vida
              </Button>
              
              <p className="mt-8 text-sm opacity-80">
                Acesso imediato • Garantia de 7 dias • Suporte dedicado
              </p>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};

export default SalesPage;
