import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import Crowd from "@/components/Crowd";
import Expertise from "@/components/Expertise";
import Motion from "@/components/Motion";
import Nav from "@/components/Nav";
import Pager from "@/components/Pager";
import ReelPhone from "@/components/ReelPhone";
import Shot from "@/components/Shot";
import Story from "@/components/Story";
import { ratio } from "@/data/image-sizes";
import { about, calendar, campaigns, copy, education, insights, jobs, person, reasons, reelNotes, reelStats, reels, skills, strategy, type Campaign, type Cover, type Job, type List, type Stat } from "@/data/portfolio";

const out = { target: "_blank", rel: "noreferrer" } as const;
const vars = (v: Record<string, string | number>) => v as CSSProperties;
const shape = (src: string) => vars({ "--ar": ratio(src) });
const figure = (label: string) => [...insights.rows, ...insights.notes].find((r) => r.label.startsWith(label))?.value ?? "";

function Heading({ children, id }: { children: string; id?: string }) {
  return <h2 id={id} data-in="heading"><span>{children}</span></h2>;
}

function Stats({ items }: { items: Stat[] }) {
  return <dl className="stats">{items.map((s) => <div key={s.label}><dt>{s.label}</dt><dd data-count>{s.value}</dd></div>)}</dl>;
}

function Tags({ items }: { items: string[] }) {
  return <ul className="tags">{items.map((t) => <li key={t}>{t}</li>)}</ul>;
}

function Lists({ lists }: { lists: List[] }) {
  return <div className="lists">{lists.map((l) => <div key={l.title}><h4>{l.title}</h4><Tags items={l.items} /></div>)}</div>;
}

function Split({ percent, left, right }: { percent: number; left: string; right: string }) {
  const rest = (100 - percent).toFixed(1);
  return (
    <div data-in="bars">
      <div className="split" role="img" aria-label={`${percent}% ${left}, ${rest}% ${right}`}><span style={{ width: `${percent}%` }} /><span /></div>
      <p className="split-key"><span>{percent}% {left}</span><span>{rest}% {right}</span></p>
    </div>
  );
}

function Tile({ className, title, children }: { className: string; title: string; children: ReactNode }) {
  return <div className={`tile ${className}`} data-in="tile"><h3>{title}</h3>{children}</div>;
}

/** A cover shown as a post in a feed. */
function Post({ c, brand }: { c: Cover; brand: string }) {
  const body = (
    <>
      <span className="post-top"><i aria-hidden="true">{brand[0]}</i>{brand}</span>
      <span className="post-img" style={shape(c.image)}><Image src={c.image} alt={c.alt} fill sizes="(max-width: 760px) 74vw, 270px" quality={88} /></span>
      <span className="post-icons" aria-hidden="true">
        <svg viewBox="0 0 24 24" className="heart"><path d="M12 20.5 4 12.7A5 5 0 0 1 11 5.6l1 1 1-1a5 5 0 0 1 7 7.1z" /></svg>
        <svg viewBox="0 0 24 24"><path d="M20 20l-1.200-4A8.500 8.500 0 1 0 16 19z" /></svg>
        <svg viewBox="0 0 24 24"><path d="M21 3 3 9.500l7 3.500 3.500 7z M21 3 10 13" /></svg>
      </span>
      <span className="post-title">{c.title}</span>
      {c.views && <span className="post-views">{c.views} views</span>}
    </>
  );
  return <li>{c.href ? <a className="post" href={c.href} {...out}>{body}</a> : <div className="post">{body}</div>}</li>;
}

/** Results and process stay in view; the detail folds away on wide screens. */
function JobMore({ j, flat }: { j: Job; flat?: boolean }) {
  const detail = (
    <>
      {j.points.length > 0 && <ul className="points">{j.points.map((p) => <li key={p}>{p}</li>)}</ul>}
      {j.lists && <Lists lists={[...j.lists, ...(j.facts ?? []).map((f) => ({ title: f.label, items: f.value.split(/, (?!Uttar)| and /) }))]} />}
    </>
  );
  return (
    <div className="wrap job-more">
      {j.stats && <Stats items={j.stats} />}
      {j.steps && <ol className="steps" aria-label="How I work each month" data-in="steps">{j.steps.map((s) => <li key={s.name}><strong>{s.name}</strong>{s.text}</li>)}</ol>}
      {flat ? detail : (j.points.length > 0 || j.lists) && <details className="job-fold"><summary>{copy.storyMore}</summary><div>{detail}</div></details>}
    </div>
  );
}

function CampaignArt({ c }: { c: Campaign }) {
  if (c.gallery) {
    return (
      <ul className={c.looks ? "looks" : c.galleryWide ? "collage is-wide" : "collage"} data-in="collage">
        {c.gallery.map((g) => <li key={g.image} style={shape(g.image)}><Image src={g.image} alt={g.alt} fill sizes="(max-width: 760px) 62vw, 260px" quality={88} /></li>)}
      </ul>
    );
  }
  return (
    <div className="phone is-tilted">
      <div className="phone-screen">{c.image && <Shot src={c.image} alt={c.alt ?? ""} sizes="(max-width: 760px) 96vw, 300px" />}</div>
    </div>
  );
}

export default function Page() {
  const peak = Math.max(...insights.activeTimes.map((t) => t.followers));
  const words = about.lead.split(" ");
  const [first, last] = person.name.split(" ");
  const covers = jobs.flatMap((j) => j.covers ?? []);
  const rows = [covers.slice(0, 6), covers.slice(6)].map((row, i) => [...row, ...reels.slice(i * 3, i * 3 + 3), ...(i ? covers.slice(0, 5) : covers.slice(6, 10))]); // repeats a few so both rows fill wide screens
  const jsonLd = {
    "@context": "https://schema.org", "@type": "Person", name: person.name, jobTitle: person.role,
    email: `mailto:${person.email}`, sameAs: [person.linkedin, person.instagram],
    address: { "@type": "PostalAddress", addressLocality: person.city, addressCountry: "IN" },
  };
  const letters = (word: string, from: number) => [...word].map((l, i) => <span className="letter" key={i} style={vars({ "--i": i + from })}>{l}</span>);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Motion />
      <Nav />

      <header className="hero">
        <div className="hero-stage">
          <h1><span className="sr">{person.name}</span></h1>
          {reels.slice(0, 4).map((r, i) => (
            <div className={`card card-${i + 1}`} key={r.title} style={vars({ "--i": i, "--ar": ratio(r.image) })}>
              <div><Image src={r.image} alt="" fill sizes="220px" quality={88} loading="eager" /><b>{r.label}</b></div>
            </div>
          ))}
          <div className="hero-photo">
            <Image src="/images/khushboo-sticker.webp" alt="Khushboo Kandpal smiling, in glasses, a beige sweater and jeans" width={878} height={1453} sizes="(max-width: 760px) 90vw, 560px" quality={88} preload />
            <span className="note" aria-hidden="true">{copy.heroNote}</span>
          </div>
          <p className="name" aria-hidden="true"><span>{letters(first, 0)}</span><span>{letters(last, 5)}</span></p>
        </div>
        <div className="hero-foot wrap">
          <p className="hero-role">{person.role} in {person.city}</p>
          <p className="hero-line">{copy.heroLine}</p>
          <div className="actions">
            <a className="btn" href={`mailto:${person.email}`}>Email me</a>
            <a className="btn btn-line" href={person.resume} download>Download résumé</a>
          </div>
        </div>
      </header>

      <main id="main">
        <div className="reel-wall" aria-hidden="true">
          {rows.map((row, i) => (
            <div className="reel-row" key={i}>{row.map((c) => <span key={c.image} style={shape(c.image)}><Image src={c.image} alt="" fill sizes="240px" /></span>)}</div>
          ))}
          <span className="note">{copy.wallNote}</span>
        </div>

        <section id="about" className="about wrap">
          <div className="about-photo" data-in="photo">
            <Image src={about.image} alt={about.alt} width={313} height={732} sizes="340px" quality={88} />
            <span className="note" aria-hidden="true">{copy.aboutNote}</span>
          </div>
          <div>
            <Heading>{about.title}</Heading>
            <p className="about-lead">{words.map((word, i) => <span key={i} style={vars({ "--p": (i / words.length).toFixed(3) })}>{word} </span>)}</p>
            <p className="about-more">{about.more}</p>
            <Tags items={about.expertise} />
          </div>
        </section>

        <section id="reels" className="reels">
          <ReelPhone />
          <div className="wrap reels-foot">
            <Stats items={reelStats} />
            <Lists lists={reelNotes} />
            <a className="btn" href={`${person.instagram}reels/`} {...out}>See all my reels on Instagram</a>
          </div>
        </section>

        <section className="insights wrap" aria-labelledby="insights-h">
          <div className="head"><Heading id="insights-h">{copy.insightsTitle}</Heading><p>{copy.insightsSource}</p></div>
          <div className="bento">
            <Tile className="t-views" title="Views">
              <p className="huge" data-count>{figure("views")}</p>
              <Split percent={insights.nonFollowerViews} left="not following me yet" right="followers" />
              <Stats items={insights.notes.filter((n) => n.label.startsWith("views on"))} />
            </Tile>
            <Tile className="t-follow" title="Followers">
              <p className="big" data-count>{figure("followers")}</p>
              <div className="grow" aria-hidden="true"><span style={{ height: `${(insights.followersBefore / insights.followersNow) * 100}%` }} /><span /></div>
              <p>Up from {insights.followersBefore.toLocaleString("en-US")}. That is {figure("follower growth")} growth, organically.</p>
            </Tile>
            <Tile className="t-reach" title="Viewers"><p className="big" data-count>{figure("viewers")}</p><p><b>{figure("of views")}</b> of views came from reels.</p></Tile>
            <Tile className="t-hours" title={copy.hoursChart}>
              <ol className="hours" data-in="bars">
                {insights.activeTimes.map((t) => (
                  <li key={t.hour} className={t.followers === peak ? "is-peak" : undefined}>
                    <span className="hours-n">{t.followers.toLocaleString("en-IN")}</span>
                    <span className="hours-bar" style={{ height: `calc(${Math.round((t.followers / peak) * 100)}% - 12px)` }} />
                    <span className="hours-h">{t.hour}</span>
                  </li>
                ))}
              </ol>
            </Tile>
            <Tile className="t-inter" title="Interactions">
              <p className="big" data-count>{figure("interactions")}</p>
              <Split percent={insights.nonFollowerInteractions} left="not following me yet" right="followers" />
              <p><b>{figure("of interactions")}</b> of interactions came from reels.</p>
            </Tile>
            <Tile className="t-small" title="Profile visits"><p className="big" data-count>{figure("profile visits")}</p></Tile>
            <Tile className="t-small" title="Accounts engaged"><p className="big" data-count>{figure("accounts engaged")}</p></Tile>
            <Tile className="t-small" title="External link taps"><p className="big" data-count>{figure("external link taps")}</p></Tile>
          </div>
        </section>

        <section id="experience" className="jobs">
          <div className="wrap"><Heading>{copy.jobsTitle}</Heading></div>
          {jobs.map((j) => (
            <article key={j.company} className={j.covers ? "job has-story" : "job"}>
              <div className="wrap job-grid">
                <div>
                  <h3>{j.company}</h3>
                  <p className="job-role">{j.role}</p>
                  <p>{j.dates}</p>
                </div>
                <p className="job-intro">{j.intro}</p>
              </div>
              {j.spotlight && (
                <div className="spot" data-in="crowd">
                  <div className="wrap spot-grid">
                    <h4>{j.spotlight.title}</h4>
                    <p className="spot-text">{j.spotlight.text}</p>
                    <p className="spot-big"><b data-count>{j.spotlight.stats[0].value}</b>{j.spotlight.stats[0].label}</p>
                    <div className="spot-side">
                      <Crowd />
                      <p><b data-count>{j.spotlight.stats[1].value}</b>{j.spotlight.stats[1].label}</p>
                    </div>
                    <Tags items={j.spotlight.how} />
                  </div>
                </div>
              )}
              {j.covers && <ul className="posts" style={vars({ "--n": j.covers.length })} data-in="posts" tabIndex={0} aria-label={`Posts for ${j.company}`}>{j.covers.map((c) => <Post key={c.title} c={c} brand={j.company.split(" (")[0]} />)}</ul>}
              <JobMore j={j} />
              {j.covers && (
                <div className="job-phone">
                  <Story job={j} />
                  <details><summary>{copy.storyMore}</summary><JobMore j={j} flat /></details>
                </div>
              )}
            </article>
          ))}
        </section>

        <section id="campaigns" className="campaigns">
          <div className="wrap"><Heading>{copy.campaignsTitle}</Heading></div>
          <div className="stack">
            {campaigns.map((c, i) => (
              <article key={c.name} className={c.looks ? "case has-looks" : "case"} style={vars({ "--i": i })}>
                <div className="case-text">
                  <h3>{c.name}</h3>
                  <p className="case-what">{c.what}</p>
                  <p className="case-fig"><b data-count>{c.figure}</b> {c.figureLabel}</p>
                  <div className="case-cols case-brief">
                    <div><h4>The goal</h4><p>{c.goal}</p></div>
                    <div><h4>What I did</h4><p>{c.did}</p></div>
                  </div>
                  {c.links && <p className="actions">{c.links.map((l) => <a key={l.href} className="btn" href={l.href} {...out}>{l.label}</a>)}</p>}
                </div>
                <div className="case-art"><CampaignArt c={c} /></div>
                <details>
                  <summary>Full case study</summary>
                  <div className="case-more">
                    <div className="case-cols case-brief-small">
                      <div><h4>The goal</h4><p>{c.goal}</p></div>
                      <div><h4>What I did</h4><p>{c.did}</p></div>
                    </div>
                    {c.stats && <Stats items={c.stats} />}
                    <div className="case-cols">
                      {c.challenge && <div><h4>The challenge</h4><p>{c.challenge}</p></div>}
                      {c.extra && <div><h4>{c.extraLabel ?? "What happened"}</h4><p>{c.extra}</p></div>}
                    </div>
                    {c.lists && <Lists lists={c.lists} />}
                  </div>
                </details>
              </article>
            ))}
          </div>
        </section>

        <section id="expertise" className="expertise wrap">
          <Heading>{copy.expertiseTitle}</Heading>
          <Expertise />
        </section>

        <section id="strategy" className="strategy">
          <div className="wrap">
            <div className="head"><Heading>{copy.strategyTitle}</Heading><p>{copy.strategyLede}</p></div>
            <div className="bento">
              <Tile className="s-aud" title={strategy.audience.title}><p className="huge">{strategy.audience.age}</p><Tags items={strategy.audience.groups} /></Tile>
              <Tile className="s-pil" title={strategy.pillars.title}><ul className="pillars">{strategy.pillars.items.map((p) => <li key={p}>{p}</li>)}</ul></Tile>
              <Tile className="s-voice" title={strategy.voice.title}><ul className="chat">{strategy.voice.items.map((v) => <li key={v}>{v}</li>)}</ul></Tile>
              <Tile className="s-fun" title={strategy.funnel.title}>
                <ol className="funnel" data-in="funnel">{strategy.funnel.steps.map((s, i) => <li key={s.name} style={vars({ "--i": i })}><strong>{s.name}</strong><span>{s.how}</span></li>)}</ol>
              </Tile>
              <Tile className="s-rhy" title={strategy.rhythm.title}><Stats items={strategy.rhythm.items} /></Tile>
            </div>
            <Pager count={5} />

            <div className="head week-head"><Heading>{copy.calendarTitle}</Heading><p>{copy.calendarLede}</p></div>
            <ol className="week" data-in="week">
              {calendar.days.map((d) => (
                <li key={d.date}>
                  <p className="week-day">{d.day}<b>{d.date}</b></p>
                  <p className="week-type">{d.type}, {d.time}</p>
                  <h4>{d.title}</h4>
                  <p>{d.text}</p>
                  <p className="week-also">{d.also.join(", ")}</p>
                </li>
              ))}
            </ol>
            <Pager count={calendar.days.length} />
            <div className="month"><h3>{calendar.monthTitle}</h3><Stats items={calendar.month} /></div>
          </div>
        </section>

        <section id="why" className="why">
          <div className="wrap">
            <Heading>{copy.whyTitle}</Heading>
            <ul className="board" data-in="board">{reasons.map((r) => <li key={r.name}><h3>{r.name}</h3><p>{r.text}</p></li>)}</ul>
            <Pager count={reasons.length} />
          </div>
        </section>

        <section className="wrap know">
          <div>
            <Heading>{copy.skillsTitle}</Heading>
            <dl className="index">{skills.map((s) => <div key={s.name}><dt>{s.name}</dt><dd>{s.items.split(", ").map((i) => <span key={i}>{i}</span>)}</dd></div>)}</dl>
          </div>
          <div className="edu">
            <Heading>{copy.educationTitle}</Heading>
            <ul>{education.map((e) => <li key={e.title}><strong>{e.title}</strong>{e.place}</li>)}</ul>
          </div>
        </section>
      </main>

      <footer id="contact" className="contact">
        <div className="wrap contact-grid">
          <div>
            <Heading>{copy.contactTitle}</Heading>
            <p className="contact-lede">{copy.contactLede}</p>
            <a className="mail" href={`mailto:${person.email}`}>{person.email}</a>
            <ul className="ways">
              <li><a href={`tel:${person.phone.replace(/\s/g, "")}`}>{person.phone}</a></li>
              <li><a href={person.linkedin} {...out}>LinkedIn</a></li>
              <li><a href={person.instagram} {...out}>{person.instagramHandle}</a></li>
              <li><a href={person.canva} {...out}>Portfolio on Canva</a></li>
              <li><a href={person.resume} download>Download résumé</a></li>
            </ul>
          </div>
          <div className="polaroid">
            <Image src="/images/khushboo-office.jpg" alt="Khushboo Kandpal in a beige blazer at an office" width={816} height={1118} sizes="(max-width: 760px) 80vw, 380px" quality={88} />
            <span className="note">{copy.contactNote}</span>
          </div>
        </div>
      </footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
