<script>
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Privacy Policy | Timestamp Converter</title>
  <meta name="description" content="Read how the Timestamp Converter protects your privacy by processing everything in your browser with no data collection." />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/">Home</a>
    <span>/</span>
    <p>Privacy Policy</p>
  </div>

  <article class="prose">
    <h1>Privacy Policy</h1>

    <p class="post-meta">Effective Date: February 27, 2026</p>

    <h2>1. Introduction</h2>
    <p>Welcome to the <strong>Timestamp Converter</strong>, a simple, client-side web utility that converts between Unix timestamps and human-readable dates. This tool is operated as a static site hosted on GitHub Pages. We are deeply committed to user privacy and follow a strict <strong>zero-data-collection</strong> model. Because all processing happens exclusively in your web browser, <strong>we never receive, store, log, or transmit any information</strong> about you or your usage. This Privacy Policy explains our practices clearly and transparently.</p>

    <h2>2. Information We Do Not Collect</h2>
    <p>Due to the fully client-side nature of the tool, we do not collect any of the following:</p>
    <ul>
      <li><strong>Personal Identifiable Information (PII)</strong> — names, email addresses, IP addresses, or any other identifiers.</li>
      <li><strong>Usage or Analytics Data</strong> — no tracking of page views, session duration, clicks, timestamps entered, or conversion results.</li>
      <li><strong>Device or Browser Information</strong> — no collection of user-agent strings, screen resolution, operating system, location, or timezone data.</li>
      <li><strong>Input Data</strong> — any Unix timestamp or date string you enter is processed locally and never leaves your device.</li>
    </ul>
    <p>Your conversions remain <strong>100% private</strong> — even from us.</p>

    <h2>3. How the Tool Operates</h2>
    <p>All functionality relies on standard JavaScript <strong>Date</strong> objects and runs entirely within your browser:</p>
    <ul>
      <li>Input values are read from form fields.</li>
      <li>Conversions are calculated using native browser APIs.</li>
      <li>Results are displayed instantly on-screen.</li>
      <li>No network requests are made except to load static assets (HTML, CSS, JS) from GitHub Pages or CDNs.</li>
    </ul>
    <p>The browser may temporarily hold your input in memory during the session, but nothing is persisted after you close or refresh the page. We do not use <em>localStorage</em>, <em>sessionStorage</em>, IndexedDB, or any other persistent mechanism.</p>

    <h2>4. Third-Party Services & CDNs</h2>
    <p>We use Bootstrap and Bootstrap Icons via public CDNs for styling. These CDNs may log basic request metadata (IP, user-agent) as part of standard HTTP delivery — but this data is <strong>not</strong> accessible to us and is governed by the respective CDN providers’ policies. No tracking scripts, analytics pixels, or advertising are included.</p>

    <h2>5. Cookies & Tracking Technologies</h2>
    <p>The Timestamp Converter <strong>does not set or use any cookies</strong>, web beacons, local storage identifiers, or fingerprinting techniques. Your visit is completely <strong>stateless</strong> from our perspective.</p>

    <h2>6. Data Security</h2>
    <p>Since we collect no data, there is no risk of data breach on our side. We recommend using a modern, updated browser and avoiding public networks when working with sensitive timestamps (e.g., from internal systems). Security of your device and browser is your responsibility.</p>

    <h2>7. Children’s Privacy</h2>
    <p>This tool is not directed to children under 13. We do not knowingly process data from children.</p>

    <h2>8. Changes to This Policy</h2>
    <p>We may revise this Privacy Policy occasionally. Updates will appear on this page with a new effective date. Continued use constitutes acceptance of changes.</p>

    <p class="italic-note">By using the Timestamp Converter you acknowledge and agree to this <strong>no-data-collection</strong> privacy model. Your trust and privacy are our highest priority.</p>
  </article>
</div>

<style>
  .post-layout {
    max-width: 800px;
    padding-top: 2rem;
    padding-bottom: 4rem;
  }

  .breadcrumbs {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 1.5rem;
    font-size: 0.9rem;
    color: var(--text-secondary);
  }
  .breadcrumbs a {
    color: var(--accent-secondary);
  }
  .breadcrumbs a:hover {
    text-decoration: underline;
  }
  .breadcrumbs p {
    margin: 0;
  }

  .prose {
    line-height: 1.8;
  }

  .prose .post-meta {
    color: var(--text-secondary);
    font-size: 0.9rem;
    margin-bottom: 2rem;
    border-bottom: 1px solid var(--border-color);
    padding-bottom: 1rem;
  }

  .prose h1, .prose h2 {
    color: var(--accent-secondary);
  }

  .prose h1 {
    font-size: 2.5rem;
    margin-bottom: 0.5rem;
  }

  .prose h2 {
    margin-top: 2.5rem;
    border-bottom: 1px solid var(--secondary-bg);
    padding-bottom: 0.5rem;
  }

  .prose p {
    color: var(--text-primary);
  }

  .prose ul {
    list-style-type: '→ ';
    padding-left: 1.5rem;
    color: var(--text-primary);
  }
  .prose ul li::marker {
    color: var(--accent-primary);
  }
  .prose ul li {
    padding-left: 0.5rem;
    margin-bottom: 0.5rem;
  }

  .prose .italic-note {
    font-style: italic;
    color: var(--text-secondary);
    text-align: center;
    margin-top: 3rem;
  }
</style>