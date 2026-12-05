import Image from "next/image";
import Link from "next/link";
import { site } from "@/site.config";
import { BotaoWhatsApp } from "@/components/BotaoWhatsApp";
import { BarraMobile } from "@/components/BarraMobile";

const contato = site.contatos[0];

function IconeWhatsApp() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.13-.28-.2-.57-.35M12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88a9.83 9.83 0 0 1 9.88 9.89c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.17-3.48-8.41" />
    </svg>
  );
}

function Estrelas() {
  return (
    <span className="estrelas" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z" />
        </svg>
      ))}
    </span>
  );
}

function Cta({ local, children, variante = "amarelo" }: { local: string; children: React.ReactNode; variante?: "amarelo" | "preto" }) {
  return (
    <BotaoWhatsApp
      local={local}
      unidade={contato.slug}
      numero={contato.whatsapp}
      mensagem={contato.mensagem}
      className={`botao botao-${variante}`}
    >
      <IconeWhatsApp />
      <span>{children}</span>
    </BotaoWhatsApp>
  );
}

export default function Home() {
  const { hero, dores, metodo, recursos, avaliacoes, equipe, galeria, duvidas, final, textos } = site;
  return (
    <>
      <header className="topo">
        <div className="topo-in">
          <a href="#inicio" className="topo-marca" aria-label={site.nome}>
            <Image src="/marca/simbolo.png" alt="" width={249} height={400} className="topo-simbolo" preload />
            <Image src="/marca/logo-texto.png" alt={site.nome} width={720} height={129} className="topo-texto" />
          </a>
          <nav className="topo-nav" aria-label="Seções">
            {site.menu.map((m) => (
              <a key={m.alvo} href={`#${m.alvo}`}>
                {m.rotulo}
              </a>
            ))}
          </nav>
          <BotaoWhatsApp
            local="cabecalho"
            unidade={contato.slug}
            numero={contato.whatsapp}
            mensagem={contato.mensagem}
            className="topo-cta"
            rotulo={`${hero.cta} pelo WhatsApp`}
          >
            <IconeWhatsApp />
            <span>{hero.cta}</span>
          </BotaoWhatsApp>
        </div>
      </header>

      <main id="inicio">
        {/* Hero */}
        <section className="hero">
          <div className="hero-texto">
            <p className="hero-apoio">{hero.apoio}</p>
            <h1>
              {hero.tituloAntes} <mark>{hero.tituloDestaque}</mark> {hero.tituloDepois}
            </h1>
            <p className="hero-lead">{hero.texto}</p>
            <div id="hero-acoes" className="hero-acoes">
              <Cta local="hero">{hero.cta}</Cta>
              <a href={site.google.link} target="_blank" rel="noopener" className="hero-google">
                <Estrelas />
                <span>
                  <strong>{site.google.nota}</strong> no Google · {site.google.avaliacoes} avaliações
                </span>
              </a>
            </div>
          </div>
          <div className="hero-foto">
            <div className="hero-foto-moldura">
              <Image
                src={hero.foto.src}
                alt={hero.foto.alt}
                width={hero.foto.largura}
                height={hero.foto.altura}
                sizes="(max-width: 860px) 100vw, 55vw"
                preload
                fetchPriority="high"
                quality={78}
              />
            </div>
            <span className="hero-selo" aria-hidden="true">
              <Image src="/marca/simbolo.png" alt="" width={249} height={400} />
            </span>
          </div>
        </section>

        <div className="mural" aria-hidden="true" />

        {/* Provas */}
        <section className="provas" aria-label="Destaques">
          {site.provas.map((p) => (
            <div key={p.valor} className="prova">
              <strong>{p.valor}</strong>
              <span>{p.texto}</span>
            </div>
          ))}
        </section>

        {/* Dores */}
        <section id="dores" className="secao secao-clara">
          <div className="cabeca">
            <h2>{dores.titulo}</h2>
            <p>{dores.texto}</p>
          </div>
          <ul className="dores">
            {dores.itens.map((d, i) => (
              <li key={d.titulo} className={`dor cor-${i % 6}`}>
                <span className="dor-marca" aria-hidden="true" />
                <h3>{d.titulo}</h3>
                <p>{d.texto}</p>
              </li>
            ))}
          </ul>
          <div className="centro">
            <Cta local="dores" variante="preto">
              {dores.cta}
            </Cta>
          </div>
        </section>

        {/* Método */}
        <section id="metodo" className="secao secao-escura metodo">
          <div className="metodo-foto">
            <Image
              src={metodo.foto.src}
              alt={metodo.foto.alt}
              width={metodo.foto.largura}
              height={metodo.foto.altura}
              sizes="(max-width: 860px) 100vw, 40vw"
            />
          </div>
          <div className="metodo-texto">
            <h2>{metodo.titulo}</h2>
            <p className="metodo-lead">{metodo.texto}</p>
            <ol className="passos">
              {metodo.passos.map((p, i) => (
                <li key={p.titulo}>
                  <span className="passo-num" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3>{p.titulo}</h3>
                    <p>{p.texto}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Cta local="metodo">{hero.cta}</Cta>
          </div>
        </section>

        {/* Públicos */}
        <section className="secao secao-clara">
          <ul className="publicos">
            {site.publicos.map((p) => (
              <li key={p.titulo} className="publico">
                <Image src={p.foto.src} alt={p.foto.alt} width={p.foto.largura} height={p.foto.altura} sizes="(max-width: 860px) 100vw, 33vw" />
                <div className="publico-texto">
                  <h3>{p.titulo}</h3>
                  <p>{p.texto}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Recursos */}
        <section className="secao secao-amarela recursos">
          <div className="recursos-texto">
            <h2>{recursos.titulo}</h2>
            <p>{recursos.texto}</p>
            <ul className="chips">
              {recursos.itens.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
          <div className="recursos-foto">
            <Image src={recursos.foto.src} alt={recursos.foto.alt} width={recursos.foto.largura} height={recursos.foto.altura} sizes="(max-width: 860px) 100vw, 35vw" />
          </div>
        </section>

        {/* Avaliações */}
        <section id="avaliacoes" className="secao secao-escura">
          <div className="cabeca cabeca-linha">
            <h2>{avaliacoes.titulo}</h2>
            <a href={site.google.link} target="_blank" rel="noopener" className="nota-google">
              <strong>{site.google.nota}</strong>
              <span>
                <Estrelas />
                {site.google.avaliacoes} avaliações no Google
              </span>
            </a>
          </div>
          <ul className="depoimentos">
            {avaliacoes.itens.map((a) => (
              <li key={a.nome} className="depoimento">
                <Estrelas />
                <blockquote>{a.texto}</blockquote>
                <p className="depoimento-nome">{a.nome}</p>
              </li>
            ))}
          </ul>
          <p className="nota-rodape">
            {avaliacoes.rodape}{" "}
            <a href={site.google.link} target="_blank" rel="noopener">
              {textos.verGoogle}
            </a>
          </p>
        </section>

        <div className="mural" aria-hidden="true" />

        {/* Equipe */}
        <section id="equipe" className="secao secao-clara equipe">
          <div className="equipe-fotos">
            <Image src={equipe.foto.src} alt={equipe.foto.alt} width={equipe.foto.largura} height={equipe.foto.altura} sizes="(max-width: 860px) 70vw, 30vw" className="equipe-foto-1" />
            <Image
              src={equipe.fotoSecundaria.src}
              alt={equipe.fotoSecundaria.alt}
              width={equipe.fotoSecundaria.largura}
              height={equipe.fotoSecundaria.altura}
              sizes="(max-width: 860px) 50vw, 22vw"
              className="equipe-foto-2"
            />
          </div>
          <div className="equipe-texto">
            <h2>{equipe.titulo}</h2>
            <p>{equipe.texto}</p>
            <p className="assinatura">
              <strong>{site.marcaAssinatura}.</strong> {equipe.assinatura}
            </p>
            <Cta local="equipe" variante="preto">
              {hero.cta}
            </Cta>
          </div>
        </section>

        {/* Galeria */}
        <section className="secao secao-escura">
          <div className="cabeca">
            <h2>{galeria.titulo}</h2>
            <p>{galeria.texto}</p>
          </div>
          <ul className="galeria">
            {galeria.fotos.map((f, i) => (
              <li key={f.src} className={`galeria-item g-${i}`}>
                <Image src={f.src} alt={f.alt} width={f.largura} height={f.altura} sizes="(max-width: 860px) 50vw, 33vw" />
              </li>
            ))}
          </ul>
        </section>

        {/* Dúvidas */}
        <section className="secao secao-clara duvidas">
          <h2>{duvidas.titulo}</h2>
          <div className="duvidas-lista">
            {duvidas.itens.map((d) => (
              <details key={d.pergunta}>
                <summary>{d.pergunta}</summary>
                <p>{d.resposta}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Contato */}
        <section id="contato" className="secao secao-escura contato">
          <div className="contato-info">
            <h2>{textos.contatoTitulo}</h2>
            <address>
              {site.endereco.linha1}
              <br />
              {site.endereco.linha2}, {site.endereco.cep}
            </address>
            <dl className="horarios">
              {site.horarios.map((h) => (
                <div key={h.dias}>
                  <dt>{h.dias}</dt>
                  <dd>{h.horas}</dd>
                </div>
              ))}
            </dl>
            <div className="contato-acoes">
              <Cta local="contato">{contato.whatsappExibicao}</Cta>
              <a href={site.endereco.mapaLink} target="_blank" rel="noopener" className="link-claro">
                {textos.rotas}
              </a>
            </div>
          </div>
          <div className="contato-mapa">
            <iframe title={`Mapa: ${site.nome}`} src={site.endereco.mapaEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </section>

        {/* Final */}
        <section className="final">
          <div className="final-in">
            <h2>{final.titulo}</h2>
            <p>{final.texto}</p>
            <Cta local="final" variante="preto">
              {final.cta}
            </Cta>
          </div>
        </section>
      </main>

      <footer className="rodape">
        <div className="rodape-in">
          <Image src="/marca/logo.png" alt={site.nome} width={640} height={581} className="rodape-logo" />
          <div className="rodape-dados">
            <p>
              {site.nomeCompleto} · {site.endereco.linha2}
            </p>
            <p>Responsável técnico: {site.responsavelTecnico}</p>
            <p>
              <a href={site.instagram} target="_blank" rel="noopener">
                {site.instagramHandle}
              </a>{" "}
              · <Link href="/privacidade">{textos.privacidade}</Link> ·{" "}
              <a href="https://www.universocriativo.me" target="_blank" rel="noopener">
                {textos.desenvolvidoPor}
              </a>
            </p>
          </div>
        </div>
      </footer>

      <BarraMobile alvo="hero-acoes" destino="contato" semLink>
        <BotaoWhatsApp local="barra_mobile" unidade={contato.slug} numero={contato.whatsapp} mensagem={contato.mensagem} className="barra-mobile">
          <IconeWhatsApp />
          <span>{hero.cta}</span>
        </BotaoWhatsApp>
      </BarraMobile>
    </>
  );
}
