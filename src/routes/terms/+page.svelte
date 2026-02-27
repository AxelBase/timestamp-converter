<script>
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Terms and Conditions | Timestamp Converter</title>
  <meta name="description" content="Understand the terms governing your use of the Timestamp Converter — a free, client-side timestamp utility." />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/">Home</a>
    <span>/</span>
    <p>Terms and Conditions</p>
  </div>

  <article class="prose">
    <h1>Terms and Conditions</h1>

    <p class="post-meta">Effective Date: February 27, 2026</p>

    <h2>1. Acceptance of Terms</h2>
    <p>By accessing or using the <strong>Timestamp Converter</strong> (the “Service”), a free, open-source, client-side web utility hosted on GitHub Pages, you agree to be bound by these Terms and Conditions. If you do not agree, please do not use the Service.</p>

    <h2>2. Description of Service</h2>
    <p>The Service is a static, browser-based tool that converts between Unix timestamps (seconds since January 1, 1970 UTC) and human-readable dates in the format YYYY-MM-DD HH:MM:SS (UTC). All processing occurs locally in your browser using standard JavaScript Date objects. <strong>No data is sent to any server</strong>, and the Service does not store or log any inputs or results.</p>

    <h2>3. Permitted Use</h2>
    <p>You may use the Service for any lawful personal, educational, or commercial purpose, including but not limited to:</p>
    <ul>
      <li>Debugging timestamps in logs and APIs</li>
      <li>Verifying date/time values in software development</li>
      <li>Quick reference during testing or data analysis</li>
    </ul>
    <p>You agree <strong>not to</strong> use the Service in any way that violates applicable laws or infringes third-party rights.</p>

    <h2>4. No Warranty – AS IS</h2>
    <p>The Service is provided <strong>“as is”</strong> and <strong>“as available”</strong> without warranties of any kind, express or implied, including but not limited to accuracy, reliability, fitness for a particular purpose, or non-infringement. Timestamp conversions rely on the browser’s JavaScript Date implementation, which may have limitations (e.g., safe range roughly 1970–2038 for full precision, behavior beyond year 9999 may be inconsistent). We do not guarantee error-free operation or suitability for critical systems (medical, financial, aviation, etc.).</p>

    <h2>5. Limitation of Liability</h2>
    <p>To the fullest extent permitted by law, we shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of or inability to use the Service, even if advised of the possibility of such damages. This includes — but is not limited to — loss of data, profits, goodwill, or business interruption.</p>

    <h2>6. Intellectual Property</h2>
    <p>The Service’s code is open-source (MIT license — see repository if available). You may view, copy, modify, and redistribute it in accordance with the license terms. The name “Timestamp Converter” and associated branding remain our property. You may not use our name or branding to imply endorsement without permission.</p>

    <h2>7. Changes to the Service or Terms</h2>
    <p>We may modify, suspend, or discontinue any part of the Service at any time without notice or liability. We may also update these Terms; continued use after changes constitutes acceptance.</p>

    <h2>8. Governing Law</h2>
    <p>These Terms are governed by the laws of the jurisdiction where the project maintainer resides, without regard to conflict-of-law principles.</p>

    <h2>9. Contact</h2>
    <p>For questions about these Terms, contact us via the project’s GitHub repository issues (if applicable) or the provided contact method.</p>

    <p class="italic-note">Use of the Timestamp Converter is provided freely and <strong>without any expectation of support, accuracy guarantees, or liability</strong>. Thank you for using the tool responsibly.</p>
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