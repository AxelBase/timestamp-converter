<script lang="ts">
  import { base } from '$app/paths';
  import '../app.css';
  import { fly } from 'svelte/transition';

  const currentYear = new Date().getFullYear();
  let isDropdownOpen = false;

  function toggleDropdown() { isDropdownOpen = !isDropdownOpen; }
  function closeDropdown() { isDropdownOpen = false; }

  function clickOutside(node: HTMLElement) {
    const handleClick = (event: MouseEvent) => {
      if (node && !node.contains(event.target as Node)) {
        node.dispatchEvent(new CustomEvent('click_outside'));
      }
    };
    document.addEventListener('click', handleClick, true);
    return {
      destroy() { document.removeEventListener('click', handleClick, true); }
    };
  }
</script>

<header class="fixed-top custom-nav shadow-sm">
  <nav class="container d-flex justify-content-between align-items-center py-3">
    
    <div class="d-flex align-items-center gap-3">
      <a href="{base}/" class="d-flex align-items-center text-decoration-none">
        <img src="{base}/AxelLab-Logo.ico" alt="Logo" class="logo-img" />
        <span class="brand-text ms-2">AxelBase</span>
      </a>

      <div class="position-relative" use:clickOutside on:click_outside={closeDropdown}>
        <button class="coffee-btn" on:click={toggleDropdown} aria-label="Support options">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M2,21V19H20V21H2M20,8V5H4V8H20M20,10H4V13C4,14.38 4.5,15.63 5.31,16.58L11.64,19H12.36L18.69,16.58C19.5,15.63 20,14.38 20,13V10M16,2H8V4H16V2Z" />
          </svg>
          <span>Support</span>
        </button>

        {#if isDropdownOpen}
          <div class="coffee-dropdown" transition:fly={{ y: -10, duration: 300 }}>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" on:click={closeDropdown}>
              <span>$3</span> One Coffee
            </a>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" on:click={closeDropdown}>
              <span>$5</span> Two Coffees
            </a>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" on:click={closeDropdown}>
              <span>$10</span> Three Coffees
            </a>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" class="custom-amt-link" on:click={closeDropdown}>
              Custom Amount
            </a>
            
            <div class="dropdown-divider"></div>
            <a 
              href="bitcoin:bc1q3p0e6vt492m4w4fpz5m2cl4zcfuqqkgaj6myc9?label=AxelBase&message=Buy%20me%20a%20coffee" 
              class="crypto-link"
              on:click={closeDropdown}
            >
              Buy via Crypto (BTC)
            </a>
          </div>
        {/if}
      </div>
    </div>

    <ul class="nav-links d-none d-lg-flex m-0 list-unstyled gap-4">
      <li><a href="{base}/">Home</a></li>
      <li><a href="{base}/#about">About</a></li>
      <li><a href="{base}/#how-to-use">How to use</a></li>
      <li><a href="{base}/#faq">FAQ</a></li>
      <li><a href="{base}/blog">Blog</a></li>
    </ul>
  </nav>
</header>

<main>
  <slot />
</main>

<footer class="releative custom-footer">
  <div class="container d-flex justify-content-between align-items-center h-100">
    <p class="m-0">© {currentYear} AxelBase Timestamp Converter</p>
    <div class="d-flex gap-4">
      <a href="{base}/privacy">Privacy</a>
      <a href="{base}/terms">Terms</a>
    </div>
  </div>
</footer>

<style>
  .custom-nav {
    background: rgba(255, 255, 255, 0.85);
    backdrop-filter: blur(10px);
    border-bottom: 2px solid var(--brand-ivory);
    z-index: 1050;
  }

  .logo-img { height: 35px; transition: var(--transition-smooth); }
  .logo-img:hover { transform: rotate(15deg) scale(1.1); }

  .brand-text {
    font-family: 'Quicksand', sans-serif;
    font-weight: 700;
    font-size: 1.5rem;
    color: var(--text-main);
  }

  .coffee-btn {
    background: var(--brand-ivory);
    border: none;
    padding: 8px 18px;
    border-radius: 50px;
    display: flex;
    align-items: center;
    gap: 8px;
    font-weight: 600;
    font-size: 0.9rem;
    transition: var(--transition-smooth);
    color: var(--text-main);
  }

  .coffee-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(230, 214, 144, 0.5);
  }

  .coffee-dropdown {
    position: absolute;
    top: 55px;
    left: 0;
    width: 220px;
    background: white;
    border-radius: 20px;
    padding: 10px;
    box-shadow: 0 12px 30px rgba(0,0,0,0.12);
    z-index: 2000;
    border: 1px solid #f1eee0;
  }

  .coffee-dropdown a {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px 15px;
    text-decoration: none;
    color: var(--text-main);
    font-size: 0.9rem;
    border-radius: 12px;
    transition: all 0.2s ease;
  }

  .coffee-dropdown a:hover { 
    background: #fdf9e7; 
    padding-left: 18px;
  }

  .coffee-dropdown span { font-weight: 700; color: #b5a45a; }

  .custom-amt-link {
    font-weight: 600;
    color: #b5a45a !important;
    justify-content: center !important;
  }

  .dropdown-divider {
    height: 1px;
    background: #eee;
    margin: 8px 10px;
  }

  .crypto-link {
    font-weight: 600;
    justify-content: center !important;
    color: #f7931a !important; /* Bitcoin Orange */
  }

  .nav-links a {
    text-decoration: none;
    color: var(--text-main);
    font-weight: 600;
    position: relative;
    transition: color 0.3s;
  }

  .nav-links a::after {
    content: '';
    position: absolute;
    bottom: -5px;
    left: 0;
    width: 0;
    height: 3px;
    background: var(--brand-ivory);
    transition: width 0.3s;
    border-radius: 5px;
  }

  .nav-links a:hover::after { width: 100%; }

  .custom-footer {
    height: 60px;
    background: white;
    border-top: 1px solid #eee;
    font-size: 0.85rem;
    color: #888;
    z-index: 1050;
  }

  .custom-footer a { text-decoration: none; color: #888; transition: 0.3s; }
  .custom-footer a:hover { color: var(--brand-ivory-dark); }
</style>