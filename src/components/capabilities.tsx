import { capabilities } from "@/content/profile";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function Capabilities() {
  return (
    <section
      id="capabilities"
      className="section"
      aria-labelledby="capabilities-title"
    >
      <div className="shell">
        <SectionHeading
          id="capabilities-title"
          index="03"
          eyebrow={capabilities.eyebrow}
          title={capabilities.title}
          accent={capabilities.titleAccent}
          intro={capabilities.intro}
        />

        <div className="cap-list">
          {capabilities.groups.map((group, index) => (
            <Reveal key={group.index} className="cap-row" delay={index * 50}>
              <span className="cap-index">{group.index}</span>
              <div className="cap-main">
                <h3 className="cap-title">{group.title}</h3>
                <p className="cap-desc">{group.description}</p>
              </div>
              <ul className="cap-tags" aria-label={`${group.title} skills`}>
                {group.items.map((item) => (
                  <li className="cap-tag" key={item}>
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}

          <Reveal className="lang-row" delay={200}>
            <span className="cap-index">05</span>
            <div className="cap-main">
              <h3 className="cap-title">Spoken languages</h3>
              <p className="cap-desc">
                The two languages I think, write, and review in.
              </p>
            </div>
            <div className="lang-items">
              {capabilities.languages.map((language) => (
                <div className="lang-item" key={language.name}>
                  <span className="lang-code" aria-hidden="true">
                    {language.name === "Portuguese" ? "PT" : "EN"}
                  </span>
                  <span className="lang-copy">
                    <span className="lang-name">{language.name}</span>
                    <span className="lang-level">{language.level}</span>
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
