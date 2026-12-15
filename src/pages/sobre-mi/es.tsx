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
                  alt="Gavina sentada en una roca junto al río"
                  className="relative aspect-[3/4] w-full object-cover shadow-[0_30px_60px_-30px_rgba(42,31,23,.55)]"
                  style={{ borderRadius: "50% 50% 2.5rem 2.5rem / 37.5% 37.5% 2.5rem 2.5rem" }}
                />
              </div>
            </div>

            <div className="grid gap-5" style={{ fontFamily: georgia, color: "#6b5347", fontSize: "clamp(1.08rem, 1.9vw, 1.25rem)", lineHeight: 1.8 }}>
              <h1 data-reveal className="font-serif text-[#8a4b34]" style={{ fontSize: "clamp(1.4rem, 2.8vw, 1.9rem)", fontWeight: 700, fontStyle: "italic" }}>
                Me presento brevemente...
              </h1>
              <p data-reveal>Mi gran despertar empezó hace trece años, cuando fui madre por primera vez.</p>
              <p data-reveal>La <strong>maternidad</strong> me llevó a <strong>revisar la relación conmigo misma, con mi feminidad, mi sexualidad y mi matriz.</strong> Fue el inicio de un camino profundo de búsqueda, transformación y regreso a mi cuerpo que todavía hoy sigo recorriendo.</p>
              <p data-reveal>Con los años he descubierto que la <strong>salud femenina</strong> no se transforma solo incorporando recursos. <strong>Se transforma cuando una mujer recupera la relación con su cuerpo, con su ciclicidad, con la naturaleza y con la sabiduría que habita en su matriz.</strong></p>
            </div>
            <div className="grid gap-5 md:col-span-2" style={{ fontFamily: georgia, color: "#6b5347", fontSize: "clamp(1.08rem, 1.9vw, 1.25rem)", lineHeight: 1.8 }}>
              <p data-reveal>Y para llegar hasta aquí he recorrido todo un camino de formación, aprendizajes y experiencias que hoy decido nombrar con conciencia y reconocimiento, porque también forman parte de cómo acompaño hoy: desde 2013 me he formado en <strong>Crianza Consciente y Educación Emocional, Terapia Gestalt, Sexualidad Alquímica Femenina, Tantra, Ciclicidad Femenina, Ginecología Natural y Ancestral, Cuidados de Matriz, Masaje de matriz, Masaje de órganos (también conocido como sobada maya, de fertilidad, abdominal...), masaje de articulaciones con rebozos, ritual La Cerrada, Fitoginecología, Herbolaria, Vapores Pelvovaginales, Huevos Vaginales (Yoni Eggs).</strong></p>
              <p data-reveal>Y todo esto <strong>no son solo formaciones, sino sobre todo procesos de transformación reales</strong> para mí, gracias a los cuales hoy tengo todos los recursos que tengo para acompañar a las mujeres.</p>
              <p data-reveal>Cierto es que no me identifico con ninguna formación en concreto, ni con unas más que con otras. Sí que <strong>cada formación ha pasado por un proceso alquímico dentro de mí</strong>, y así, de cada una, <strong>he extraído mi propia manera.</strong></p>
              <p data-reveal>Y quiero nombrar también que en todo este camino, desde hace unos cuantos años, me sigo acompañando de la medicina de los temazcales y del compromiso como danzante de luna.</p>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}
