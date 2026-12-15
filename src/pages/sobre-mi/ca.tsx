import logoImage from "@/assets/gavina-logo.png";

const georgia = 'Georgia, "Times New Roman", serif';

export function SobreMi() {
  return (
    <main data-motion="manual" className="relative overflow-hidden bg-background font-serif text-foreground">
      {/* Watermark */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center"
        style={{
          maskImage: "radial-gradient(ellipse at center, black 55%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 55%, transparent 80%)",
        }}
      >
        <img src={logoImage} alt="" className="w-[90vw] max-w-[1300px] opacity-[0.08]" />
      </div>

      <div className="relative z-10">
        {/* Història */}
        <section className="mx-auto max-w-6xl px-6 pb-16 pt-12 sm:px-8 md:pb-24 md:pt-16">
          <div className="grid items-start gap-x-12 gap-y-8 md:grid-cols-[0.85fr_1.15fr] md:gap-x-16 md:gap-y-10">
            <div className="self-start">
              <div data-reveal className="relative mx-auto w-[78%] max-w-[420px] md:w-full">
                <div aria-hidden className="absolute -inset-3 bg-[#d8a797]/35 md:-inset-4" style={{ borderRadius: "50% 50% 2.5rem 2.5rem / 37.5% 37.5% 2.5rem 2.5rem" }} />
                <img
                  src="/web/sobre-mi.jpg"
                  alt="La Gavina asseguda en una roca al riu"
                  className="relative aspect-[3/4] w-full object-cover shadow-[0_30px_60px_-30px_rgba(42,31,23,.55)]"
                  style={{ borderRadius: "50% 50% 2.5rem 2.5rem / 37.5% 37.5% 2.5rem 2.5rem" }}
                />
              </div>
            </div>

            <div className="grid gap-5" style={{ fontFamily: georgia, color: "#6b5347", fontSize: "clamp(1.08rem, 1.9vw, 1.25rem)", lineHeight: 1.8 }}>
              <h1 data-reveal className="font-serif text-[#8a4b34]" style={{ fontSize: "clamp(1.4rem, 2.8vw, 1.9rem)", fontWeight: 700, fontStyle: "italic" }}>
                Em presento breument...
              </h1>
              <p data-reveal>El meu gran despertar va començar fa tretze anys, quan vaig ser mare per primera vegada.</p>
              <p data-reveal>La <strong>maternitat</strong> em va portar a <strong>revisar la relació amb mi mateixa, amb la meva feminitat, la meva sexualitat i la meva matriu.</strong> Va ser l&apos;inici d&apos;un camí profund de recerca, transformació i retorn al meu cos que encara avui continuo recorrent.</p>
              <p data-reveal>Amb els anys he descobert que la <strong>salut femenina</strong> no es transforma només incorporant recursos. <strong>Es transforma quan una dona recupera la relació amb el seu cos, amb la seva ciclicitat, amb la natura i amb la saviesa que habita en la seva matriu.</strong></p>
            </div>
            <div className="grid gap-5 md:col-span-2" style={{ fontFamily: georgia, color: "#6b5347", fontSize: "clamp(1.08rem, 1.9vw, 1.25rem)", lineHeight: 1.8 }}>
              <p data-reveal>I per arribar fins aquí he recorregut tot un camí de formació, aprenentatges i experiències que avui decideixo nombrar amb consciència i reconeixement, perquè formen part també de com acompanyo avui: des del 2013 m&apos;he format en <strong>Criança Conscient i Educació Emocional, Teràpia Gestalt, Sexualitat Alquímica Femenina, Tantra, Ciclicitat Femenina, Ginecologia Natural i Ancestral, Cures de Matriu, Massatge matriu, Massatge d&apos;òrgans (també coneguda com a sobada maia, de fertilitat, abdominal...), massatge d&apos;articulacions amb rebozos, ritual La Cerrada, Fitoginecologia, Herbolaria, Vapors Pelvicovaginals, Ous Vaginals (Yoni Eggs).</strong></p>
              <p data-reveal>I tot això <strong>no són només formacions, sinó sobretot processos de transformació reals</strong> per mi gràcies als quals avui tinc tots els recursos que tinc per acompanyar les dones.</p>
              <p data-reveal>Cert és que no m&apos;identifico amb cap formació en concret, ni amb unes més que amb altres. Sí que <strong>cada formació ha passat un procés alquímic dins meu</strong>, i així, de cada una, <strong>n&apos;he extret la meva manera pròpia.</strong></p>
              <p data-reveal>I vull nombrar també que en tot aquest camí, des de fa uns quants anys, em continuo acompanyant de la medicina dels temazcals i del compromís com a dansant de lluna.</p>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}
