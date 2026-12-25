(() => {
  "use strict";

  const pageContent = document.getElementById("page-content");
  const navButtons = Array.from(document.querySelectorAll("[data-view]"));
  const breadcrumbCurrent = document.getElementById("breadcrumb-current");
  const sidebar = document.getElementById("sidebar");
  const mobileMenu = document.getElementById("mobile-menu");
  const commandDialog = document.getElementById("command-dialog");

  const pageTitles = {
    overview: "Overview",
    evidence: "Scientific evidence",
    figures: "Figure library",
    rights: "Rights & licences",
    review: "Scientific review",
    audit: "Audit trail"
  };

  const notConnected = '<span class="connection-badge">NOT CONNECTED</span>';

  function overviewPage() {
    return `
      <section class="hero">
        <div class="hero-copy">
          <p class="eyebrow">THE PEDIATRIC KNOWLEDGE WORKBENCH</p>
          <h1>Knowledge that <em>earns trust.</em></h1>
          <p>Preserve, structure, and explore pediatric radiology knowledge with evidence, rights, and human review kept visible at every step.</p>
          <div class="button-row">
            <button class="button button-primary" type="button" data-go="evidence">Explore scientific evidence <span aria-hidden="true">↗</span></button>
            <button class="button button-secondary" type="button" data-go="figures">Open figure library <span aria-hidden="true">→</span></button>
          </div>
        </div>
        <div class="hero-panel">
          <div class="panel-heading"><strong>Knowledge assurance chain</strong><span>6 DISTINCT GATES</span></div>
          <div class="chain-list">
            <div class="chain-item"><span class="chain-index">01</span><span><strong>Article identity</strong><small>DOI · PMID · independent source records</small></span>${notConnected}</div>
            <div class="chain-item"><span class="chain-index">02</span><span><strong>Journal ranking</strong><small>ISSN · provider · year · category</small></span>${notConnected}</div>
            <div class="chain-item"><span class="chain-index">03</span><span><strong>Figure provenance</strong><small>Original asset · panel · caption</small></span>${notConnected}</div>
            <div class="chain-item"><span class="chain-index">04</span><span><strong>Rights decision</strong><small>Store · display · annotate · distribute</small></span>${notConnected}</div>
            <div class="chain-item"><span class="chain-index">05</span><span><strong>Scientific review</strong><small>Clinical context · rationale · limitations</small></span>${notConnected}</div>
            <div class="chain-item"><span class="chain-index">06</span><span><strong>Final approval</strong><small>Named, accountable human decision</small></span>${notConnected}</div>
          </div>
        </div>
      </section>

      <section class="section-block">
        <div class="section-heading"><div><h2>Knowledge assurance at a glance</h2><p>Live operational metrics will appear only after a verified backend connection.</p></div><span class="state-label">PREVIEW STATES</span></div>
        <div class="status-grid">
          <article class="status-card"><div class="status-card-top"><span class="status-icon">⌕</span><span class="state-label">NOT CONNECTED</span></div><h3>Article provenance</h3><p>Crossref and PubMed identity comparison.</p></article>
          <article class="status-card"><div class="status-card-top"><span class="status-icon">↗</span><span class="state-label">NOT CONNECTED</span></div><h3>Journal ranking</h3><p>Independent provider records and snapshots.</p></article>
          <article class="status-card"><div class="status-card-top"><span class="status-icon">▧</span><span class="state-label">NOT CONNECTED</span></div><h3>Figure-level records</h3><p>Original caption, source, and classification.</p></article>
          <article class="status-card"><div class="status-card-top"><span class="status-icon">◇</span><span class="state-label">NOT CONNECTED</span></div><h3>Rights governance</h3><p>Use-specific permission and restrictions.</p></article>
        </div>
      </section>

      <section class="section-block">
        <div class="section-heading"><div><h2>One workspace. Connected disciplines.</h2><p>Navigate by the work to be completed, not by internal software modules.</p></div></div>
        <div class="module-grid">
          <button class="module-card" type="button" data-go="evidence"><span class="module-symbol">⌕</span><h3>Scientific evidence</h3><p>Resolve article identity and compare independent bibliographic sources.</p></button>
          <button class="module-card" type="button" data-go="figures"><span class="module-symbol">▧</span><h3>Figure library</h3><p>Organize image, chart, diagram, caption, and pediatric context at figure level.</p></button>
          <button class="module-card" type="button" data-go="rights"><span class="module-symbol">◇</span><h3>Rights & licences</h3><p>Keep storing, displaying, annotating, and distributing permissions separate.</p></button>
          <button class="module-card" type="button" data-go="review"><span class="module-symbol">✓</span><h3>Scientific review</h3><p>Capture reviewer identity, rationale, uncertainty, and decision history.</p></button>
          <button class="module-card" type="button" data-go="audit"><span class="module-symbol">≋</span><h3>Audit trail</h3><p>Trace accountable actors and governed decisions with preserved events.</p></button>
          <button class="module-card" type="button" data-go="review"><span class="module-symbol">◎</span><h3>Knowledge lifecycle</h3><p>Propose, verify, structure, review, approve, monitor, and revise knowledge.</p></button>
        </div>
      </section>

      <section class="section-block">
        <div class="section-heading"><div><h2>Knowledge lifecycle</h2><p>Distinct stages; no automatic promotion from source verification to approval.</p></div></div>
        <div class="lifecycle">
          <div class="lifecycle-step"><b>01 / RECEIVE</b><strong>Propose</strong><small>Intake & scope</small></div>
          <div class="lifecycle-step"><b>02 / VERIFY</b><strong>Verify sources</strong><small>Identity & rights</small></div>
          <div class="lifecycle-step"><b>03 / STRUCTURE</b><strong>Classify</strong><small>Taxonomy & context</small></div>
          <div class="lifecycle-step"><b>04 / REVIEW</b><strong>Appraise</strong><small>Human review</small></div>
          <div class="lifecycle-step"><b>05 / APPROVE</b><strong>Authorize</strong><small>Accountable decision</small></div>
          <div class="lifecycle-step"><b>06 / EVOLVE</b><strong>Monitor</strong><small>Revise or retire</small></div>
        </div>
      </section>

      <section class="section-block split-grid">
        <article class="surface-card">
          <h2>Recent knowledge activity</h2>
          <p>Activity will be sourced from the governed audit and knowledge APIs.</p>
          <div class="empty-state"><span class="empty-symbol">≋</span><strong>No live activity</strong><p>Connect the authenticated backend to display attributable events. This preview does not invent records or actors.</p></div>
        </article>
        <article class="surface-card">
          <h2>Connected services</h2>
          <p>Connection state is not inferred from local configuration.</p>
          <div class="connection-list">
            <div class="connection-row"><span><strong>Crossref</strong><small>Article metadata provider</small></span>${notConnected}</div>
            <div class="connection-row"><span><strong>PubMed / NCBI</strong><small>Biomedical literature provider</small></span>${notConnected}</div>
            <div class="connection-row"><span><strong>Keycloak</strong><small>Identity and access management</small></span>${notConnected}</div>
          </div>
        </article>
      </section>`;
  }

  function evidencePage() {
    return `
      <div class="page-heading"><div><p class="eyebrow">PROVENANCE · INDEPENDENT SOURCES</p><h1>Scientific evidence</h1><p>Establish what an article is before making claims about its journal, figures, or reuse rights.</p></div><span class="heading-note">Crossref + PubMed · live queries disabled in preview</span></div>
      <div class="split-grid">
        <article class="surface-card">
          <h2>Find an article</h2><p>Search by DOI, PMID, or exact article title when the provider adapter is connected.</p>
          <form id="evidence-form">
            <div class="input-row"><input class="text-input" id="evidence-query" name="query" type="search" placeholder="Enter DOI, PMID, or article title" aria-label="DOI, PMID, or article title"><button class="button button-primary" type="submit">Search sources</button></div>
          </form>
          <p class="inline-feedback" id="evidence-feedback" role="status">Preview only — this form will not send a network request.</p>
          <div class="tag-row"><span class="soft-tag">DOI resolution</span><span class="soft-tag">PMID lookup</span><span class="soft-tag">Title comparison</span><span class="soft-tag">Publication date policy</span></div>
        </article>
        <article class="surface-card">
          <h2>Provider readiness</h2><p>Provider identity, retry, and evidence capture must be verified independently.</p>
          <div class="connection-list">
            <div class="connection-row"><span><strong>Crossref REST API</strong><small>mailto identity · response snapshot</small></span>${notConnected}</div>
            <div class="connection-row"><span><strong>NCBI E-utilities</strong><small>tool/email identity · optional API key</small></span>${notConnected}</div>
          </div>
        </article>
      </div>
      <section class="section-block surface-card">
        <div class="section-heading"><div><h2>Evidence comparison</h2><p>Each provider remains an independent evidence source.</p></div><span class="state-label">NO RECORDS LOADED</span></div>
        <div class="table-wrap"><table class="data-table"><thead><tr><th>FIELD</th><th>CROSSREF</th><th>PUBMED</th><th>COMPARISON</th></tr></thead><tbody><tr><td colspan="4" class="empty-table">No article has been queried. Live provider evidence is not available in this prototype.</td></tr></tbody></table></div>
      </section>
      <div class="notice-card"><strong>Integrity rule:</strong> article identity verification and journal-ranking verification are separate. A verified DOI/PMID must never imply a verified Q1/Q2 ranking.</div>`;
  }

  function figuresPage() {
    return `
      <div class="page-heading"><div><p class="eyebrow">VISUAL KNOWLEDGE · FIGURE-LEVEL PROVENANCE</p><h1>Figure library</h1><p>A structured home for radiology images, diagrams, charts, and original scientific captions — with rights and provenance attached to each figure.</p></div><span class="heading-note">No image files or records loaded</span></div>
      <div class="tool-card-grid">
        <article class="surface-card"><span class="module-symbol">▧</span><h3>Figure identity</h3><p>Article, figure number, panel label, source URL, and original caption.</p><div class="tag-row"><span class="soft-tag">DOI / PMID</span><span class="soft-tag">Fig. / Panel</span></div></article>
        <article class="surface-card"><span class="module-symbol">⌗</span><h3>Pediatric context</h3><p>Modality, anatomy, age group, developmental context, and clinical topic.</p><div class="tag-row"><span class="soft-tag">Modality</span><span class="soft-tag">Age-aware taxonomy</span></div></article>
      </div>
      <section class="section-block surface-card">
        <div class="section-heading"><div><h2>Browse figure assets</h2><p>Filters will apply to real, rights-governed figure records after API integration.</p></div><span class="state-label">NOT CONNECTED</span></div>
        <div class="tag-row"><span class="soft-tag">All modalities</span><span class="soft-tag">X-ray</span><span class="soft-tag">Ultrasound</span><span class="soft-tag">CT</span><span class="soft-tag">MRI</span><span class="soft-tag">Diagram</span><span class="soft-tag">Chart</span></div>
        <div class="empty-state"><span class="empty-symbol">▧</span><strong>Your figure library starts with traceable sources</strong><p>No sample image is shown because the prototype has no verified figure record or reuse permission to display.</p></div>
      </section>
      <div class="notice-card"><strong>Rights-aware rendering:</strong> the interface must not display or distribute an external figure merely because its article source is verified. Figure-level rights and permitted actions must be checked first.</div>`;
  }

  function rightsPage() {
    return `
      <div class="page-heading"><div><p class="eyebrow">RIGHTS GOVERNANCE · PERMITTED USE</p><h1>Rights & licences</h1><p>Permission is specific to the asset and the action. A licence label alone is not a complete rights decision.</p></div><span class="heading-note">Figure-level scope required</span></div>
      <section class="surface-card">
        <div class="section-heading"><div><h2>Rights decision matrix</h2><p>Each action requires its own documented permission or restriction.</p></div><span class="state-label">NO RIGHTS RECORDS</span></div>
        <div class="table-wrap"><table class="data-table"><thead><tr><th>USE ACTION</th><th>REQUIRED EVIDENCE</th><th>DECISION STATE</th></tr></thead><tbody>
          <tr><td>Store</td><td>Licence or explicit storage permission</td><td>${notConnected}</td></tr>
          <tr><td>Display</td><td>Display permission and attribution requirements</td><td>${notConnected}</td></tr>
          <tr><td>Annotate</td><td>Modification / derivative-use permission</td><td>${notConnected}</td></tr>
          <tr><td>Distribute</td><td>Distribution permission and scope</td><td>${notConnected}</td></tr>
        </tbody></table></div>
      </section>
      <div class="tool-card-grid">
        <article class="surface-card"><h3>Licence evidence</h3><p>Licence name, canonical licence URL, version, attribution, and restrictions.</p></article>
        <article class="surface-card"><h3>Permission evidence</h3><p>Permission reference, grantor, scope, permitted actions, expiry, and reviewer.</p></article>
      </div>
      <div class="notice-card"><strong>Fail-closed rule:</strong> missing, ambiguous, expired, or out-of-scope permission must not be interpreted as permission to store, show, annotate, or distribute a figure.</div>`;
  }

  function reviewPage() {
    return `
      <div class="page-heading"><div><p class="eyebrow">HUMAN ACCOUNTABILITY · SCIENTIFIC QUALITY</p><h1>Scientific review</h1><p>Separate metadata verification from scientific appraisal and final professional approval.</p></div><span class="heading-note">AI does not self-approve knowledge</span></div>
      <section class="surface-card">
        <h2>Review and approval gates</h2><p>The sequence below describes the governance model. It is not a live queue.</p>
        <div class="gate-list">
          <div class="gate-row"><span class="gate-number">01</span><span><strong>Article identity verified</strong><small>DOI/PMID identity, independent source records, and preserved snapshots.</small></span>${notConnected}</div>
          <div class="gate-row"><span class="gate-number">02</span><span><strong>Journal ranking verified</strong><small>ISSN, provider, year, category, quartile, and evidence snapshot.</small></span>${notConnected}</div>
          <div class="gate-row"><span class="gate-number">03</span><span><strong>Figure provenance verified</strong><small>Original figure, panel identity, source location, and original caption.</small></span>${notConnected}</div>
          <div class="gate-row"><span class="gate-number">04</span><span><strong>Figure rights cleared</strong><small>Figure-level scope, permitted uses, restrictions, and rights reviewer.</small></span>${notConnected}</div>
          <div class="gate-row"><span class="gate-number">05</span><span><strong>Scientific review completed</strong><small>Named independent reviewer, timestamp, rationale, and limitations.</small></span>${notConnected}</div>
          <div class="gate-row"><span class="gate-number">06</span><span><strong>Final approval</strong><small>Accountable approver independent of prior verification roles.</small></span>${notConnected}</div>
        </div>
      </section>
      <div class="notice-card"><strong>Review integrity:</strong> source verification, journal ranking, scientific review, rights review, and final approval remain separate responsibilities with independent evidence.</div>`;
  }

  function auditPage() {
    return `
      <div class="page-heading"><div><p class="eyebrow">GOVERNANCE · TRACEABILITY</p><h1>Audit trail</h1><p>Every governed action must be attributable to a verified identity and an authorized role.</p></div><span class="heading-note">No live actor session or events</span></div>
      <section class="surface-card">
        <div class="section-heading"><div><h2>Recent governed events</h2><p>Events will be read from the protected audit service, not reconstructed in the browser.</p></div><span class="state-label">NO EVENTS LOADED</span></div>
        <div class="table-wrap"><table class="data-table"><thead><tr><th>TIME</th><th>ACTOR</th><th>ACTION</th><th>RESOURCE</th><th>DECISION</th></tr></thead><tbody><tr><td colspan="5" class="empty-table">No audit events. The preview does not fabricate users, roles, timestamps, or decisions.</td></tr></tbody></table></div>
      </section>
      <div class="tool-card-grid">
        <article class="surface-card"><h3>Verified actor identity</h3><p>Subject, issuer, client, token/session context, and server-verified roles.</p></article>
        <article class="surface-card"><h3>Append-only evidence</h3><p>Immutable event references, decision rationale, and integrity verification.</p></article>
      </div>
      <div class="notice-card"><strong>Security boundary:</strong> a displayed role or hidden control in this browser is not proof of authorization. The API must authenticate and authorize every protected request.</div>`;
  }

  const renderers = { overview: overviewPage, evidence: evidencePage, figures: figuresPage, rights: rightsPage, review: reviewPage, audit: auditPage };

  function setView(view, syncLocation = true) {
    const key = Object.hasOwn(renderers, view) ? view : "overview";
    pageContent.innerHTML = renderers[key]();
    breadcrumbCurrent.textContent = pageTitles[key];
    navButtons.forEach((button) => {
      const active = button.dataset.view === key;
      button.classList.toggle("active", active);
      if (active) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });
    sidebar.classList.remove("open");
    mobileMenu.setAttribute("aria-expanded", "false");
    pageContent.focus({ preventScroll: true });
    if (syncLocation && window.location.hash !== `#${key}`) window.location.hash = key;
  }

  document.addEventListener("click", (event) => {
    const viewButton = event.target.closest("[data-go], [data-view-link], [data-command-view]");
    if (viewButton) {
      const view = viewButton.dataset.go || viewButton.dataset.viewLink || viewButton.dataset.commandView;
      setView(view);
      if (commandDialog.open) commandDialog.close();
      return;
    }
  });

  navButtons.forEach((button) => button.addEventListener("click", () => setView(button.dataset.view)));

  document.getElementById("theme-toggle").addEventListener("click", () => {
    document.documentElement.dataset.theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  });

  mobileMenu.addEventListener("click", () => {
    const isOpen = sidebar.classList.toggle("open");
    mobileMenu.setAttribute("aria-expanded", String(isOpen));
  });

  document.getElementById("global-search").addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      setView("evidence");
      const query = document.getElementById("evidence-query");
      if (query) {
        query.value = event.currentTarget.value;
        query.focus();
      }
    }
  });

  // Delegated: the form is rendered with its page, after this script has run.
  pageContent.addEventListener("submit", (event) => {
    if (event.target.id !== "evidence-form") return;
    event.preventDefault();
    const query = document.getElementById("evidence-query").value.trim();
    const feedback = document.getElementById("evidence-feedback");
    feedback.textContent = query
      ? "Preview only: no request was sent. Connect the authenticated provenance API to query Crossref and PubMed."
      : "Enter a DOI, PMID, or article title. No network request will be sent in preview.";
  });

  function openCommands() {
    // showModal() throws when the dialog is already open.
    if (!commandDialog.open) commandDialog.showModal();
  }

  document.getElementById("command-trigger")?.addEventListener("click", openCommands);
  document.getElementById("close-command").addEventListener("click", () => commandDialog.close());
  commandDialog.addEventListener("click", (event) => {
    if (event.target === commandDialog) commandDialog.close();
  });

  document.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      openCommands();
    }
    if (event.key === "Escape") {
      sidebar.classList.remove("open");
      mobileMenu.setAttribute("aria-expanded", "false");
    }
  });

  window.addEventListener("hashchange", () => {
    const requested = window.location.hash.slice(1);
    const nextView = Object.hasOwn(renderers, requested) ? requested : "overview";
    if (requested !== nextView) {
      setView(nextView);
      return;
    }
    const activeView = navButtons.find((button) => button.classList.contains("active"))?.dataset.view;
    if (activeView !== nextView) setView(nextView, false);
  });

  // Keep the initial route deterministic and local; no browser storage or network calls.
  const requestedView = window.location.hash.slice(1);
  setView(Object.hasOwn(renderers, requestedView) ? requestedView : "overview");
})();
