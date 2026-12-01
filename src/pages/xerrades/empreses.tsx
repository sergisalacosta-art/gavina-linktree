import { proposalCss } from "./proposal-style";
import { Down, factIcons, Hills, Sprig } from "./parts";
const mail = "mailto:gavina.salutciclica@gmail.com";
const t = {
  "eyebrow": "Salut menstrual a l'entorn laboral",
  "title": "Com resoldre el dolor menstrual",
  "subtitle": "Sense fàrmacs, sense plàstics i sense intervencions.",
  "tagline": "Prevenció i tractament natural de la dismenorrea i la síndrome premenstrual.",
  "facts": [
    {
      "icon": "people",
      "label": "A qui s’adreça",
      "text": "Xerrada adreçada a les treballadores",
      "wide": true
    },
    {
      "icon": "talk",
      "label": "Format",
      "text": "Xerrada en cercle, amb espai per a preguntes, resolució de dubtes i compartició de casos personals, si cal."
    },
    {
      "icon": "talk",
      "label": "Durada",
      "text": "2 hores. Possibilitat d’adaptar els horaris als torns."
    },
    {
      "icon": "place",
      "label": "Inversió",
      "text": "Sol·licitar pressupost"
    }
  ],
  "heroAlt": "Xerrada en grup",
  "more": "Vols saber-ne més?",
  "presKicker": "Presentació de la xerrada",
  "presTitle": "Cuidar les treballadores també vol dir tenir en compte la seva salut menstrual.",
  "pres": [
    "Una proposta per comprendre millor el funcionament del cicle menstrual ovulatori, conèixer els factors que poden contribuir al dolor menstrual i descobrir recursos d’autocura femenina que les treballadores puguin incorporar al seu dia a dia."
  ],
  "objKicker": "Objectius i contingut",
  "objTitle": "Què hi trobaràs",
  "objLead": "Una xerrada per entendre què és un cicle menstrual saludable, quins senyals d’alerta cal observar i quines pautes d’autocura poden ajudar a prevenir i atendre desequilibris ginecològics.",
  "items": [
    "Senyals d’un cicle saludable i senyals d’alerta durant la fase premenstrual i la menstruació.",
    "Què és normal i què no hem de naturalitzar.",
    "Què és un cicle menstrual ovulatori i què vol dir ser cíclica.",
    "Recursos per acompanyar-te durant la fase premenstrual i durant els dies de la menstruació.",
    "Pautes de tractament natural per a la dismenorrea (dolor menstrual) i la síndrome premenstrual.",
    "Hàbits i rutines d’autocura al llarg del cicle.",
    "Aprendre a cuidar-se de manera natural, pràctica, econòmica i senzilla.",
    "Conseqüències i riscos d’emmascarar els símptomes i què cal saber sobre els anticonceptius hormonals."
  ],
  "photosAlt": [
    "Xerrada en grup",
    "Xerrada en petit grup"
  ],
  "facKicker": "Facilitadora",
  "role": "Terapeuta en Salut Cíclica Femenina",
  "fac": [
    "Acompanyo les dones a comprendre la seva naturalesa cíclica, a reconnectar amb el seu cos i a incorporar les autocures femenines naturals i ancestrals a la seva vida quotidiana.",
    "Amb aquesta xerrada vull apropar la salut menstrual a l’entorn laboral i oferir a les treballadores coneixements i recursos pràctics perquè puguin comprendre millor els senyals del seu cos, cuidar-se al llarg del cicle i gestionar el seu benestar menstrual amb més consciència i autonomia.",
    "Crec en la importància de construir entorns laborals que reconeguin la naturalesa cíclica de les dones i que contribueixin a una cultura de cura, escolta i respecte per la seva salut."
  ],
  "portraitAlt": "Retrat de Gavina Freixa Rius",
  "closing": "Invertir en salut menstrual és invertir en el benestar de les dones que formen part de l’empresa.",
  "cta": "Sol·licitar pressupost"
} as const;
export function EmpresesPage() {
  return (
    <main className="pp">
      <style dangerouslySetInnerHTML={{ __html: proposalCss }} />

      <section className="hero">
        <div className="wrap">
          <div>
            <p className="eyebrow">{t.eyebrow}</p>
            <h1>
              {t.title}
              <small style={{fontStyle:"normal"}}>{t.subtitle}</small>
            </h1>
            <p className="tagline"><em>{t.tagline}</em></p>
            
            <ul className="facts">
              {t.facts.map((f) => (
                <li key={f.label} className={"wide" in f && f.wide ? "wide" : undefined}>
                  {factIcons[f.icon]}
                  <div>
                    <b>{f.label}</b>
                    <span>{f.label === "Inversió" ? <><a href={mail} style={{textDecoration:"underline", color:"var(--burgundy)", fontWeight:600}}>{f.text}</a><br/><a href="https://mail.google.com/mail/?view=cm&fs=1&to=gavina.salutciclica%40gmail.com" target="_blank" rel="noopener noreferrer" style={{fontSize:".8rem"}}>Obrir amb Gmail</a></> : f.text}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="hero-art">
            <img src="/web/xerrada-2.jpg" width={1400} height={764} alt={t.heroAlt} />
          </div>
        </div>
      </section>

      <div className="more">
        <p>{t.more}</p>
        <Down />
      </div>

      <section className="block">
        <div className="narrow">
          <p className="kicker">{t.presKicker}</p>
          <h2 className="title">{t.presTitle}</h2>
          <div className="prose">
            {t.pres.map((p, i) => (
              <p key={i} className={i === 0 ? "lead" : undefined}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="block tint">
        <div className="wrap">
          <p className="kicker">{t.objKicker}</p>
          <h2 className="title">{t.objTitle}</h2>
          <p className="lead" style={{ maxWidth: 820, marginTop: 0, marginBottom: 22 }}>{t.objLead}</p>
          <ul className="objectives">
            {t.items.map((it) => (
              <li key={it} >{it}</li>
            ))}
          </ul>
          <div className="photos" style={{ marginTop: 28, gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}>
            <img src="/web/xerrada-2.jpg" alt={t.photosAlt[0]} loading="lazy" style={{height:"auto", aspectRatio:"4 / 3", objectFit:"cover"}} />
            <img src="/web/xerrada-1.jpg" alt={t.photosAlt[1]} loading="lazy" style={{height:"auto", aspectRatio:"4 / 3", objectFit:"cover"}} />
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap facilitator">
          <img src="/web/retrat.jpg" alt={t.portraitAlt} loading="lazy" />
          <div>
            <p className="kicker">{t.facKicker}</p>
            <h3>Gavina Freixa Rius</h3>
            <p className="role">{t.role}</p>
            <div className="prose">
              {t.fac.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="closing">
        <div className="narrow">
          <div className="divider"><Sprig /></div>
          <div className="wash">
            <p>{t.closing}</p>
          </div>
          <div>
            <a className="btn" href={mail}>
              
              {t.cta}
            </a>
          </div>
          <p className="contact-line">
            Gavina Freixa Rius · <a href="tel:+34616351534">616 351 534</a> ·{" "}
            <a href="mailto:gavina.salutciclica@gmail.com">gavina.salutciclica@gmail.com</a>
          </p>
        </div>
        <Hills />
      </section>
    </main>
  );
}

