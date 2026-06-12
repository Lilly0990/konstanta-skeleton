// Структурний скелет лендінгу Konstanta OÜ — без дизайну, плейсхолдер-контент.
// Семантична розмітка повторює структуру оригіналу. Стилі накладаються пізніше.

export default function Home() {
  return (
    <>
      {/* ─────────── HEADER ─────────── */}
      <header>
        <div>[ Logo ]</div>
        <strong>Brand Name</strong>
        <nav>
          <ul>
            <li><a href="#services">Nav link 1</a></li>
            <li><a href="#methods">Nav link 2</a></li>
            <li><a href="#network">Nav link 3</a></li>
          </ul>
        </nav>
        {/* Перемикач мов */}
        <div>
          <button type="button">RU</button>
          <button type="button">EE</button>
          <button type="button">EN</button>
        </div>
        <a href="#lead">CTA button</a>
      </header>

      <main>
        {/* ─────────── HERO ─────────── */}
        <section id="hero">
          <p>Badge / eyebrow</p>
          <h1>Main heading (H1) — placeholder</h1>
          <p>Subtitle paragraph — placeholder description text.</p>

          {/* Селектор категорій техніки */}
          <p>Select category label</p>
          <ul>
            <li><button type="button">Category 1</button></li>
            <li><button type="button">Category 2</button></li>
            <li><button type="button">Category 3</button></li>
            <li><button type="button">Category 4</button></li>
            <li><button type="button">Category 5</button></li>
          </ul>

          <a href="#lead">Primary CTA</a>
        </section>

        {/* ─────────── TUNING / ВИДИ ОПТИМІЗАЦІЇ ─────────── */}
        <section id="tuning">
          <p>Eyebrow</p>
          <h2>Section heading (H2) — placeholder</h2>
          <p>Section intro — placeholder.</p>
          <ul>
            {Array.from({ length: 6 }).map((_, i) => (
              <li key={i}>
                <span>Tag {i + 1}</span>
                <h3>Card title {i + 1}</h3>
                <p>Card description placeholder.</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ─────────── EXAMPLES / ПРИКЛАДИ РОБІТ ─────────── */}
        <section id="examples">
          <p>Eyebrow</p>
          <h2>Section heading (H2) — placeholder</h2>
          <p>Section intro — placeholder.</p>
          <article>
            <h3>Example model name</h3>
            <p>Action placeholder → Result placeholder</p>
          </article>
          {/* Індикатори/перемикання прикладів */}
          <ul>
            {Array.from({ length: 5 }).map((_, i) => (
              <li key={i}><button type="button" aria-label={`Example ${i + 1}`}>•</button></li>
            ))}
          </ul>
        </section>

        {/* ─────────── SERVICES / ПОСЛУГИ ─────────── */}
        <section id="services">
          <p>Eyebrow</p>
          <h2>Section heading (H2) — placeholder</h2>
          <ul>
            {Array.from({ length: 3 }).map((_, i) => (
              <li key={i}>
                <span>0{i + 1}</span>
                <h3>Service title {i + 1}</h3>
                <p>Service description placeholder.</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ─────────── METHODS / МЕТОДИ ─────────── */}
        <section id="methods">
          <p>Eyebrow</p>
          <h2>Section heading (H2) — placeholder</h2>
          <p>Section intro — placeholder.</p>

          {/* Список методів */}
          <ul>
            {Array.from({ length: 3 }).map((_, i) => (
              <li key={i}>
                <strong>Method tag {i + 1}</strong>
                <span>Method description placeholder.</span>
              </li>
            ))}
          </ul>

          {/* Картка обладнання */}
          <article>
            <h3>Hardware title</h3>
            <p>Hardware description placeholder.</p>
          </article>

          {/* Картка AI-платформи */}
          <article>
            <p>AI tag</p>
            <h3>AI platform title</h3>
            <p>AI platform description placeholder.</p>
          </article>
        </section>

        {/* ─────────── NETWORK / МЕРЕЖА ─────────── */}
        <section id="network">
          <h2>Section heading (H2) — placeholder</h2>
          <p>Section intro — placeholder.</p>
          <ul>
            {Array.from({ length: 2 }).map((_, i) => (
              <li key={i}>
                <strong>Stat {i + 1}</strong>
                <span>Stat label {i + 1}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* ─────────── LEAD FORM / ФОРМА ЗАЯВКИ ─────────── */}
        <section id="lead">
          <form>
            <h2>Form title — placeholder</h2>
            <p>Form note — placeholder.</p>

            <label htmlFor="plate">Field 1 label *</label>
            <input id="plate" name="plate" type="text" required placeholder="Placeholder" />

            <label htmlFor="phone">Field 2 label *</label>
            <input id="phone" name="phone" type="tel" required placeholder="Placeholder" />

            <fieldset>
              <legend>Services label</legend>
              {Array.from({ length: 6 }).map((_, i) => (
                <label key={i}>
                  <input type="checkbox" name="service" value={`option-${i + 1}`} />
                  Option {i + 1}
                </label>
              ))}
            </fieldset>

            <label htmlFor="name">Field 3 label (optional)</label>
            <input id="name" name="name" type="text" placeholder="Placeholder" />

            <button type="submit">Submit button</button>
          </form>
        </section>
      </main>

      {/* ─────────── FOOTER ─────────── */}
      <footer>
        <div>[ Logo ]</div>
        <p>Footer line — placeholder</p>
        <p>Tagline — placeholder</p>
      </footer>
    </>
  );
}
