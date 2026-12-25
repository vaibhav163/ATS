import { useEffect } from "react";
import { Link } from "react-router-dom";
import { FocusLinks, SectionHead } from "../components/PageBits.jsx";
import EnquiryForm from "../components/EnquiryForm.jsx";
import { openLead } from "../components/Header.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import Seo from "../components/Seo.jsx";
import { SITE } from "../config.js";
import { LANDINGS, landingProjects } from "../data/landings.js";
import { waLink } from "../data/projects/index.js";
import { track } from "../lib/tracking.js";
import NotFound from "./NotFound.jsx";

// SEO landing page by configuration / property type (2/3/4/5 BHK,
// Residential, Commercial). Same design as the city pages; inventory is
// filtered live from project data, New Launch first. Scope is site-wide
// (all cities where ATS projects are listed) with Noida, Greater Noida
// and Ghaziabad as the stated main focus, matching the city pages.
export default function LandingPage({ landing }) {
  const list = landing ? landingProjects(landing) : [];
  useEffect(() => {
    if (landing) track("page_view", { view: "landing", landing: landing.slug });
  }, [landing]);
  if (!landing) return <NotFound />;

  const cities = [...new Set(list.map((p) => p.cityName))];
  const title =
    landing.h1a + " in Noida, Greater Noida & Ghaziabad | Channel Partner";
  const description =
    list.length > 0
      ? "Explore " + list.length + " " + landing.h1a + ": " +
        list.slice(0, 4).map((p) => p.name).join(", ") +
        (list.length > 4 ? " and more" : "") +
        ". Prices, floor plans, galleries and RERA details. Call +91 87997 56026."
      : "No " + landing.h1a + " are listed right now. Browse all ATS Group projects in Noida, Greater Noida and Ghaziabad, or call +91 87997 56026 for upcoming options.";
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE.url + "/" },
        { "@type": "ListItem", position: 2, name: "Projects", item: SITE.url + "/projects" },
        { "@type": "ListItem", position: 3, name: landing.label, item: SITE.url + "/" + landing.slug },
      ]},
      { "@type": "ItemList", name: landing.h1a,
        itemListElement: list.map((p, i) => ({
          "@type": "ListItem", position: i + 1,
          name: p.name + " — " + (p.location || p.cityName),
          url: SITE.url + "/projects/" + p.slug,
        })) },
    ],
  };
  const others = LANDINGS.filter((l) => l.slug !== landing.slug);
  const first = list[0] || null;
  // Hero photo: first matching project's own hero (1366px, sharp);
  // the config image is only the zero-match fallback.
  const heroImg = (first && first.hero) || landing.img;

  return (
    <div className="ap">
      <Seo title={title} description={description} path={landing.slug} image={heroImg} jsonLd={jsonLd} />
      <section className="ap-page-hero">
        <img className="ap-page-hero-bg" src={heroImg} alt={landing.h1a + (first ? " — " + first.name : "")} fetchPriority="high" />
        <div className="ap-wrap ap-page-hero-in">
          <nav className="ap-crumbs" aria-label="Breadcrumb" style={{ paddingTop: 0, marginBottom: 18 }}>
            <Link to="/">Home</Link> <span aria-hidden="true">›</span>
            <Link to="/projects">Projects</Link> <span aria-hidden="true">›</span>
            <span aria-current="page">{landing.label}</span>
          </nav>
          <h1>{landing.h1a} — <em>{landing.h1b}</em></h1>
          <p className="ap-sub">
            {list.length} project{list.length === 1 ? "" : "s"} listed — New Launch first, then
            Ongoing, Under Construction and Delivered. Our main focus is Noida, Greater Noida
            and Ghaziabad{cities.length ? "; this list covers " + cities.join(", ") + "." : "."}
          </p>
          <FocusLinks />
          <div className="ap-center" style={{ marginTop: 18, justifyContent: "flex-start" }}>
            <button type="button" className="ap-btn red"
              onClick={() => openLead({ project: first ? first.slug : "", intent: landing.label + " enquiry" })}>
              Enquire Now
            </button>
            <a className="ap-btn outline" href={"tel:+" + SITE.phoneIntl}
              data-track="call_click" onClick={() => track("call_click")}>
              Call {SITE.phoneDisplay}
            </a>
            <a className="ap-btn green" target="_blank" rel="noopener"
              data-track="whatsapp_click" onClick={() => track("whatsapp_click")}
              href={waLink("Hi, I'm interested in " + landing.h1a + ". Please share details.")}>
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      <section className="ap-sec" style={{ paddingTop: 44 }}>
        <div className="ap-wrap">
          <p className="ap-sub" style={{ maxWidth: 860, marginBottom: 28 }}>{landing.intro}</p>
          {list.length ? (
            <div className="ap-grid">
              {list.map((p, i) => <ProjectCard key={p.slug} p={p} eager={i < 3} />)}
            </div>
          ) : (
            <div className="ap-empty">
              <h2>No {landing.h1a} listed right now</h2>
              <p>
                Nothing in our current ATS inventory matches this page — new launches are added
                as they are announced. Browse the alternatives below, or ask us what's coming up.
              </p>
              <div className="ap-center" style={{ marginTop: 0 }}>
                <Link className="ap-btn red" to="/projects">Browse All Projects</Link>
                <a className="ap-btn outline" href={"tel:+" + SITE.phoneIntl}
                  data-track="call_click" onClick={() => track("call_click")}>
                  Call {SITE.phoneDisplay}
                </a>
                <a className="ap-btn green" target="_blank" rel="noopener"
                  data-track="whatsapp_click" onClick={() => track("whatsapp_click")}
                  href={waLink("Hi, I'm looking for " + landing.h1a + ". Please suggest options.")}>
                  WhatsApp Us
                </a>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="ap-sec tint">
        <div className="ap-wrap">
          <SectionHead eyebrow="Explore More"
            title={<>ATS Projects by <em>Configuration &amp; Type</em></>}
            sub="Every list below is filtered live from the same project data — counts always match the projects shown." />
          <div className="ap-chip-row" style={{ justifyContent: "center" }}>
            {others.map((l) => (
              <Link key={l.slug} className="ap-chip" to={"/" + l.slug}>
                {l.label} ({landingProjects(l).length})
              </Link>
            ))}
            <Link className="ap-chip" to="/projects">All ATS Projects</Link>
          </div>
          <div style={{ maxWidth: 860, margin: "44px auto 0" }}>
            <p className="ap-sub">
              Prices and availability change with each project's phase — where a starting price
              is not published, the card shows "Price on Request" and our desk will share the
              current price list. RERA numbers are shown on each project page exactly as
              recorded; please verify them on the respective state RERA portal before booking.
            </p>
          </div>
          <div style={{ maxWidth: 760, margin: "44px auto 0" }}>
            <EnquiryForm
              key={landing.slug}
              defaultProject={first ? first.slug : ""}
              heading={"Enquire about " + landing.h1a}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
