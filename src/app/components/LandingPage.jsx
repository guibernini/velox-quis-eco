"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Home, Zap, CheckCircle, ArrowRight, DollarSign, AlertTriangle, Flame, TrendingUp, XCircle, ShieldCheck, MousePointer2, Sparkles } from "lucide-react";
import { FaWhatsapp, FaInstagram, FaEnvelope } from "react-icons/fa";

// --- COMPONENTE DE NÚMEROS ANIMADOS ---
function AnimatedNumber({ value, suffix, duration, start, prefix = "" }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startVal = 0;
    const interval = setInterval(() => {
      startVal += value / (duration / 20);
      if (startVal >= value) { setCount(value); clearInterval(interval); }
      else { setCount(Math.floor(startVal)); }
    }, 20);
    return () => clearInterval(interval);
  }, [start, value, duration]);
  return <span>{prefix}{count.toLocaleString('pt-BR')}{suffix}</span>;
}

export default function LandingPage() {
  const router = useRouter();

  // --- CONFIGURAÇÕES ---
  const whatsappNumber = "5511951569352"; 
  const whatsappBase = `https://wa.me/${whatsappNumber}`;
  const instagramLink = "https://www.instagram.com/veloxsolar.pompeiahome/";
  const emailLink = "mailto:saopaulo.pompeia@veloxsolarenergia.com.br";
  const webhookUrl = "https://hook.us2.make.com/hcstumoeycg1xhdy9q4uk4r07kpzytij"; 
  const googleAdsId = "AW-17791443438"; 
  const conversionLabel = "AW-17791443438/q-NqCPPHz9UbEO7Dz6NC";

  // --- SISTEMA DE REDIRECIONAMENTO ---
  const trackConversion = (eventName) => {
    if (typeof window !== "undefined" && window.gtag) {
      const sendTo = (eventName === 'Contact' || eventName === 'Lead') ? conversionLabel : googleAdsId;
      window.gtag('event', 'conversion', { 'send_to': sendTo });
    }
  };

  const redirectToThankYou = (finalUrl, originName, skipTracking = false) => {
    if (!skipTracking) trackConversion('Contact');
    localStorage.setItem("velox_redirect", finalUrl);
    router.push("/obrigado");
  };

  const handleWhatsAppClick = (origin, customMsg = "") => {
    const msg = customMsg || "Olá! Quero parar de rasgar dinheiro com minha conta de luz.";
    const finalUrl = `${whatsappBase}?text=${encodeURIComponent(msg)}`;
    redirectToThankYou(finalUrl, origin);
  };

  // --- ESTADOS DO QUIZ ---
  const [step, setStep] = useState(1);
  const [loadingBar, setLoadingBar] = useState(0);
  const [sendingLead, setSendingLead] = useState(false);
  const [openIndex, setOpenIndex] = useState(null);
  const [answers, setAnswers] = useState({ faixaConta: "", estado: "", motivoPerda: "", nome: "", telefone: "" });

  const handleOptionClick = (key, value) => {
    setAnswers({ ...answers, [key]: value });
    setStep(step + 1);
  };

  const handleQuizSubmit = async () => {
    if (!answers.nome || !answers.telefone) return alert("Preencha seus dados.");
    setSendingLead(true);
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data_criacao: new Date().toLocaleString("pt-BR"), origem: "LP PREMIUM V6 IMAGEM", ...answers })
      });
    } catch (e) { console.error(e); }
    const text = `*🚨 DIAGNÓSTICO: ESTOU RASGANDO DINHEIRO (${answers.estado})* \n\n💸 Gasto: ${answers.faixaConta}\n👤 Nome: ${answers.nome}`;
    redirectToThankYou(`${whatsappBase}?text=${encodeURIComponent(text)}`, 'Quiz Lead', false);
    setSendingLead(false);
  };

  const statsRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true });

  return (
    <div className="min-h-screen bg-[#030408] text-slate-300 font-sans selection:bg-[#00FF88] selection:text-black antialiased">

      {/* BOTÃO FLUTUANTE PREMIUM */}
      <button 
        onClick={() => handleWhatsAppClick('Botão Flutuante')}
        className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-5 rounded-full shadow-[0_10px_40px_rgba(37,211,102,0.4)] animate-bounce border border-white/20 group overflow-hidden"
      >
        <FaWhatsapp size={28} className="relative z-10" />
        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
      </button>

      {/* ================= HERO SECTION (IMAGEM RESTAURADA) ================= */}
      <section className="relative min-h-screen flex items-center pt-20 pb-12 overflow-hidden">
        {/* Glows sutis de fundo para profundidade */}
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#00FF88]/5 blur-[120px] rounded-full pointer-events-none z-10"></div>
        
        <div className="absolute inset-0 z-0">
            {/* VOLTEI A IMAGEM: Opacidade 100% e brilho total para impacto */}
            <Image src="/hero-solar.webp" alt="Fundo Solar Velox" fill className="object-cover opacity-100" priority />
            
            {/* Degradê sutil no topo e forte na base para garantir leitura do texto */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#030408]/30 via-[#030408]/80 to-[#030408]" />
        </div>

        <div className="container mx-auto px-6 grid lg:grid-cols-12 gap-16 items-center relative z-20">
          <motion.div className="lg:col-span-7" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-black/50 backdrop-blur-sm text-[#00FF88] text-[10px] font-black mb-8 uppercase tracking-[3px]">
               <Sparkles size={14} /> Tecnologia de Liberdade Energética
            </div>
            <h1 className="text-6xl lg:text-8xl font-black text-white leading-[0.9] mb-8 tracking-tighter shadow-text">
              O sol não te manda fatura. <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00FF88] to-emerald-400">Por que você ainda paga?</span>
            </h1>
            <p className="text-white text-lg lg:text-xl max-w-lg mb-12 leading-relaxed font-medium shadow-text">
              Pare de sustentar os lucros das companhias de energia. Transforme seu telhado em um <span className="text-white border-b-2 border-[#00FF88]">ativo financeiro lucrativo.</span>
            </p>
            <div className="grid grid-cols-2 gap-6 max-w-md bg-black/40 backdrop-blur-sm p-4 rounded-xl border border-white/5">
                <div className="flex items-center gap-3 text-xs font-bold text-gray-200 uppercase tracking-widest"><XCircle className="text-red-500" size={16} /> Fim das Taxas</div>
                <div className="flex items-center gap-3 text-xs font-bold text-gray-200 uppercase tracking-widest"><CheckCircle className="text-[#00FF88]" size={16} /> 95% de Economia</div>
            </div>
          </motion.div>

          {/* QUIZ PREMIUM (GLASS) */}
          <motion.div className="lg:col-span-5" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}>
            <div className="bg-[#0A0C12]/90 backdrop-blur-2xl border border-white/10 p-10 rounded-[40px] shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#00FF88]/50 to-transparent"></div>
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div key="s1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <p className="text-[#00FF88] text-[10px] font-black uppercase tracking-[4px] mb-2">Passo 01</p>
                    <h3 className="text-3xl font-black text-white mb-8 tracking-tight leading-none">Qual o valor do seu prejuízo mensal?</h3>
                    <div className="grid gap-4">
                      {["R$ 300 - R$ 800", "R$ 801 - R$ 1.500", "Acima de R$ 1.500"].map(v => (
                        <button key={v} onClick={() => handleOptionClick('faixaConta', v)} className="w-full p-5 rounded-2xl border border-white/5 bg-white/5 hover:border-[#00FF88]/50 hover:bg-[#00FF88]/5 transition-all text-left font-bold text-lg flex justify-between items-center group">
                          {v} <ArrowRight size={20} className="text-white group-hover:text-[#00FF88] transition-all"/>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                    <p className="text-[#00FF88] text-[10px] font-black uppercase tracking-[4px] mb-2">Passo 02</p>
                    <h3 className="text-3xl font-black text-white mb-2 tracking-tight">Onde você mora?</h3>
                    <p className="text-slate-500 text-xs font-bold mb-8 uppercase tracking-widest italic">*O desconto varia por Estado</p>
                    <div className="space-y-6">
                      <input 
                        type="text" 
                        placeholder="DIGITE SEU ESTADO (Ex: SP)" 
                        value={answers.estado} 
                        onChange={(e) => setAnswers({...answers, estado: e.target.value.toUpperCase()})}
                        className="w-full p-6 rounded-2xl bg-black border border-white/10 focus:border-[#00FF88] outline-none font-black text-2xl text-center uppercase tracking-[8px] transition-all text-[#00FF88]"
                      />
                      <button onClick={() => setStep(3)} className="w-full bg-white text-black font-black py-5 rounded-2xl hover:bg-[#00FF88] transition-all uppercase tracking-widest">Continuar</button>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div key="s3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                    <p className="text-[#00FF88] text-[10px] font-black uppercase tracking-[4px] mb-2">Passo 03</p>
                    <h3 className="text-3xl font-black text-white mb-8 tracking-tight">O que mais te indigna hoje?</h3>
                    <div className="grid gap-4">
                      {["Taxas abusivas", "Bandeira Vermelha", "Aumentos anuais"].map(v => (
                        <button key={v} onClick={() => { handleOptionClick('motivoPerda', v); setStep(4); 
                          let progress = 0;
                          const interval = setInterval(() => {
                            progress += 5; setLoadingBar(progress);
                            if (progress >= 100) { clearInterval(interval); setStep(5); }
                          }, 40);
                        }} className="w-full p-5 rounded-2xl border border-white/5 bg-white/5 hover:border-[#00FF88] transition-all text-left font-bold italic">
                          {v}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {step === 4 && (
                  <div className="text-center py-16">
                    <div className="w-16 h-16 border-[3px] border-[#00FF88] border-t-transparent rounded-full animate-spin mx-auto mb-8 shadow-[0_0_20px_#00FF88]"></div>
                    <p className="text-xs font-black text-[#00FF88] uppercase tracking-[5px] animate-pulse">Cruzando Dados de Irradiação em {answers.estado}...</p>
                  </div>
                )}

                {step === 5 && (
                  <motion.div key="s5" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
                    <div className="text-center mb-10">
                      <div className="w-16 h-16 bg-[#00FF88]/10 text-[#00FF88] rounded-full flex items-center justify-center mx-auto mb-6 border border-[#00FF88]/30"><ShieldCheck size={32}/></div>
                      <h3 className="text-3xl font-black text-white italic uppercase tracking-tighter leading-none">Viabilidade <br/> Confirmada</h3>
                    </div>
                    <div className="space-y-4">
                      <input type="text" placeholder="SEU NOME" value={answers.nome} onChange={(e) => setAnswers({...answers, nome: e.target.value})} className="w-full p-5 rounded-2xl bg-black border border-white/10 focus:border-[#00FF88] outline-none transition-all font-black uppercase tracking-wider" />
                      <input type="tel" placeholder="SEU WHATSAPP" value={answers.telefone} onChange={(e) => setAnswers({...answers, telefone: e.target.value})} className="w-full p-5 rounded-2xl bg-black border border-white/10 focus:border-[#00FF88] outline-none transition-all font-black uppercase tracking-wider" />
                      <button onClick={handleQuizSubmit} disabled={sendingLead} className="w-full bg-[#00FF88] text-black font-black py-6 rounded-2xl hover:shadow-[0_0_40px_rgba(0,255,136,0.5)] transition-all uppercase italic text-xl">
                        {sendingLead ? "PROCESSANDO..." : "RESGATAR MINHA ECONOMIA"}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= STATS SECTION (COLOR BLOCK Grafite) ================= */}
      <section ref={statsRef} className="py-24 bg-[#0A0C12] border-y border-white/5 relative z-10">
        <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12">
          {[
            { label: "Economia Real", val: 95, suf: "%", icon: <DollarSign size={16} className="text-[#00FF88]"/> },
            { label: "Garantia Sol", val: 25, suf: " Anos", icon: <ShieldCheck size={16} className="text-blue-500"/> },
            { label: "Inflação Estancada", val: 110, suf: "%+", icon: <Flame size={16} className="text-red-500"/> },
            { label: "Projetos Velox", val: 1000, suf: "+", icon: <Home size={16} className="text-white"/> }
          ].map((s, i) => (
            <div key={i} className="text-center group">
              <div className="text-5xl lg:text-7xl font-black text-white mb-4 tracking-tighter group-hover:text-[#00FF88] transition-colors shadow-text">
                <AnimatedNumber value={s.val} suffix={s.suf} duration={1500} start={statsInView} />
              </div>
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-[5px] flex items-center justify-center gap-2">{s.icon} {s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= CONTENT SECTION (Preto Absoluto) ================= */}
      <section className="py-32 bg-[#030408] relative overflow-hidden z-10">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-5xl lg:text-7xl font-black text-white mb-10 leading-[0.9] uppercase italic tracking-tighter shadow-text">
                O lucro é deles. <br/><span className="text-red-500">O prejuízo é seu.</span>
              </h2>
              <p className="text-slate-400 text-xl mb-12 leading-relaxed font-medium">
                Diferente da sua casa, a conta de luz é uma dívida que você nunca termina de pagar. O sistema solar é a única forma de <span className="text-white font-bold italic underline decoration-[#00FF88]">demitir a sua empresa de energia</span>.
              </p>
              <div className="space-y-8">
                <div className="flex gap-8 items-start group">
                    <div className="w-px h-16 bg-red-500 group-hover:h-20 transition-all duration-500"></div>
                    <div><h4 className="text-white font-black text-2xl italic uppercase tracking-tighter mb-2 shadow-text">Dívida Infinita</h4><p className="text-slate-500 font-medium">Se você não gera sua luz, você paga aluguel vitalício. Ponto.</p></div>
                </div>
                <div className="flex gap-8 items-start group">
                    <div className="w-px h-16 bg-[#00FF88] group-hover:h-20 transition-all duration-500"></div>
                    <div><h4 className="text-white font-black text-2xl italic uppercase tracking-tighter mb-2 shadow-text">Patrimônio Real</h4><p className="text-slate-500 font-medium">Seu telhado vira uma fábrica de dinheiro que valoriza o imóvel.</p></div>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2 flex justify-center relative">
              <div className="absolute -inset-10 bg-[#00FF88]/5 blur-[100px] rounded-full"></div>
              <div className="relative aspect-[4/3] w-full max-w-sm overflow-hidden rounded-[30px] border border-white/10 shadow-2xl group">
                <Image src="/solar-texto.jpeg" alt="Energia Livre" fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-700"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center px-4">
                    <span className="bg-red-600 text-white font-black text-3xl p-5 skew-x-[-15deg] shadow-2xl block border-2 border-white/20">CHEGA DE PAGAR</span>
                </div>
              </div>
            </div>
        </div>
      </section>

      {/* ================= FAQ (Grafite) ================= */}
      <section className="py-32 bg-[#0A0C12] relative z-10">
        <div className="container mx-auto px-6 max-w-4xl">
            <h2 className="text-4xl lg:text-6xl font-black text-center mb-20 italic uppercase tracking-tighter text-white shadow-text">O que te impede de <br/><span className="text-[#00FF88]">parar de perder</span> dinheiro?</h2>
            <div className="space-y-6">
                {[
                    { q: "O investimento é muito alto?", a: "Mais alto é o valor acumulado dos seus boletos nos próximos 10 anos. Trocamos sua conta atual por uma parcela fixa que tem data para acabar." },
                    { q: "E se o sol não bater forte?", a: "O Brasil tem radiação extrema. Mesmo nublado o sistema gera. O excedente vira crédito pra usar à noite ou na chuva. Sem sustos." },
                    { q: "As placas estragam rápido?", a: "Garantia de 25 anos. Tecnologia Tier-1 feita para aguentar granizo e tempestades. É patrimônio para uma vida inteira." }
                ].map((f, i) => (
                    <div key={i} className="bg-[#030408] border border-white/5 rounded-[24px] overflow-hidden transition-all hover:border-[#00FF88]/40 shadow-xl">
                        <button onClick={() => setOpenIndex(openIndex === i ? null : i)} className="w-full flex justify-between items-center p-8 text-left font-black text-xl text-gray-200 uppercase italic leading-none">
                          {f.q}
                          <span className={`text-[#00FF88] text-2xl transition-transform ${openIndex === i ? 'rotate-45' : ''}`}>+</span>
                        </button>
                        <AnimatePresence>
                          {openIndex === i && (
                            <motion.div initial={{height:0}} animate={{height:"auto"}} exit={{height:0}} className="overflow-hidden">
                              <div className="p-8 pt-0 text-slate-500 font-bold leading-relaxed border-t border-white/5 italic">{f.a}</div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                    </div>
                ))}
            </div>
            <div className="mt-20 text-center">
                <button onClick={() => handleWhatsAppClick('Botão FAQ')} className="bg-[#25D366] text-white font-black py-6 px-16 rounded-2xl hover:scale-105 transition-all text-2xl italic uppercase shadow-[0_20px_60px_rgba(37,211,102,0.3)]">
                    Falar com um consultor agora
                </button>
            </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="py-24 bg-[#030408] border-t border-white/5 relative overflow-hidden text-center z-10">
        <div className="container mx-auto px-6">
          <h4 className="text-4xl font-black text-white mb-6 tracking-tighter shadow-text">VELOX<span className="text-[#00FF88]">SOLAR</span></h4>
          <p className="text-slate-600 font-black uppercase text-xs tracking-[10px] mb-16">Derrubando o monopólio da energia</p>
          
          <div className="flex justify-center gap-12 mb-20">
            <a href={instagramLink} target="_blank" className="text-slate-700 hover:text-white transition-all scale-150"><FaInstagram size={24}/></a>
            <a href={emailLink} className="text-slate-600 hover:text-white transition-all scale-150"><FaEnvelope size={24}/></a>
            <button onClick={() => handleWhatsAppClick('Footer')} className="text-slate-700 hover:text-[#00FF88] transition-all scale-150"><FaWhatsapp size={24}/></button>
          </div>
          
          <div className="h-px w-32 bg-gradient-to-r from-transparent via-red-600 to-transparent mx-auto mb-10"></div>
          <p className="text-slate-800 text-[10px] font-black uppercase tracking-[5px] leading-loose max-w-xl mx-auto">
            © 2026 VELOX SOLAR ENERGY - ZERANDO O BOLETO DE QUEM PENSA GRANDE. <br/> 
            ESTANCANDO O SANGRAMENTO FINANCEIRO BRASILEIRO.
          </p>
        </div>
      </footer>
    </div>
  );
}