<script>
  import { base } from '$app/paths';

  const posts = [
    { 
      href: '/blog/posts/post1', 
      title: 'What Is a Unix Timestamp and Why It Matters', 
      description: 'An introduction to epoch time — seconds since January 1, 1970 UTC — and why this integer format remains the universal standard for time in programming, databases, APIs, and debugging.' 
    },
    { 
      href: '/blog/posts/post2', 
      title: 'How Browser Date Objects Convert Timestamps Behind the Scenes', 
      description: 'A look at JavaScript’s native Date object: how it interprets Unix timestamps (in milliseconds), handles UTC internally, and produces human-readable output — including the automatic UTC string formatting.' 
    },
    { 
      href: '/blog/posts/post3', 
      title: 'Bidirectional Conversion: From Seconds to Readable Date and Back', 
      description: 'Practical explanation of two-way conversion in the browser — turning epoch seconds into YYYY-MM-DD HH:MM:SS strings and parsing them back to valid timestamps, all without leaving client-side code.' 
    },
    { 
      href: '/blog/posts/post4', 
      title: 'Understanding UTC in Conversions and Avoiding Local Time Pitfalls', 
      description: 'Why every conversion in this tool stays strictly in UTC, how browser timezone display can mislead, and techniques to ensure consistent results regardless of the user’s location.' 
    },
    { 
      href: '/blog/posts/post5', 
      title: 'Handling Invalid Inputs and Edge Cases Gracefully', 
      description: 'Common failure modes — non-numeric timestamps, malformed date strings, dates before 1970, extremely large/future values — and how the tool detects and reports them clearly.' 
    },
    { 
      href: '/blog/posts/post6', 
      title: 'Real-Time Current Timestamp: Keeping Time Ticking in the Browser', 
      description: 'Technical breakdown of displaying and auto-updating the live UTC timestamp every second using setInterval and Date.now() — a simple yet reliable way to show “right now” in epoch and readable form.' 
    },
    { 
      href: '/blog/posts/post7', 
      title: 'Browser Limitations and the Practical Range of Safe Conversions', 
      description: 'Exploring JavaScript Date boundaries — safe integer limits, behavior past year 9999, millisecond precision, the Year 2038 problem shadow — and what users can realistically expect from client-side timestamp tools.' 
    }
  ];
</script>

<svelte:head>
  <title>Blog | Timestamp Converter Insights</title>
  <meta name="description" content="Articles and guides explaining Unix timestamps, browser-based conversions, UTC handling, edge cases, and best practices for using this simple client-side timestamp utility." />
</svelte:head>

<div class="container fade-in blog-index">
  <header class="blog-header">
    <h1><i class="bi bi-clock-history"></i> Blog: Timestamp Converter Insights</h1>
    <p class="subtitle">
      Practical explanations, technical deep-dives, and usage tips for working with Unix timestamps and human-readable dates — all handled entirely in the browser with zero server involvement.
      Focus on accuracy, UTC consistency, and understanding JavaScript’s Date behavior.
    </p>
  </header>

  <div class="posts-grid">
    {#each posts as post}
      <a href="{base}{post.href}" class="card post-card">
        <div class="card-body">
          <h2 class="post-title">{post.title}</h2>
          <p class="post-description">{post.description}</p>
          <span class="read-more">Read Article →</span>
        </div>
      </a>
    {/each}
  </div>
</div>

<style>
  .blog-index {
    padding-top: 2rem;
    padding-bottom: 4rem;
  }

  .blog-header {
    text-align: center;
    margin-bottom: 3rem;
    border-bottom: 1px solid var(--border-color);
    padding-bottom: 2rem;
  }

  .blog-header h1 {
    font-size: 2.8rem;
    margin-bottom: 1rem;
  }

  .subtitle {
    font-size: 1.1rem;
    color: var(--text-secondary);
    max-width: 700px;
    margin: 0 auto;
    line-height: 1.7;
  }

  .posts-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 1.5rem;
  }

  .post-card {
    text-decoration: none;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  .post-card .card-body {
    display: flex;
    flex-direction: column;
    height: 100%;
  }

  .post-title {
    font-size: 1.25rem;
    color: var(--accent-secondary);
    margin-bottom: 0.75rem;
  }

  .post-description {
    color: var(--text-secondary);
    flex-grow: 1;
    margin-bottom: 1rem;
  }

  .read-more {
    color: var(--accent-primary);
    font-weight: 600;
    align-self: flex-start;
    transition: var(--transition-fast);
  }

  .post-card:hover .read-more {
    transform: translateX(5px);
  }
</style>