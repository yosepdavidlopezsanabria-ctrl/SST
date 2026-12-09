/* ==========================================================================
   Application Router, Sidebar Controls, Drawer Shortcuts & Bootstrap
   ========================================================================== */

window.NexoraSST = window.NexoraSST || {};

(function (ns) {
  const ROUTES = {
    empresa: { num: '01', label: 'Empresa y Diagnóstico SST' },
    matriz: { num: '02', label: 'Matriz de Peligros GTC 45' },
    pausas: { num: '03', label: 'Pausas Activas y Fatiga' },
    galeria: { num: '04', label: '20 Peligros Antes / Después' },
    glosario: { num: '05', label: 'Glosario SST (30 términos)' },
    legal: { num: '06', label: 'Marco Legal de SST' },
    puesto: { num: '07', label: 'Puesto Ideal Desarrollador' },
    qa: { num: '08', label: 'Lista de Chequeo QA' }
  };

  let currentRoute = 'empresa';

  function closeMobileSidebar() {
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('sidebarBackdrop');
    if (sidebar) sidebar.classList.remove('is-open');
    if (backdrop) backdrop.classList.remove('is-open');
  }

  function navigate(route, updateHash = true) {
    const target = ROUTES[route] ? route : 'empresa';
    currentRoute = target;

    document.querySelectorAll('.view-section').forEach((sec) => {
      sec.classList.toggle('is-active', sec.id === `view-${target}`);
    });

    document.querySelectorAll('.nav-link').forEach((btn) => {
      const active = btn.getAttribute('data-route') === target;
      btn.classList.toggle('is-active', active);
      if (active) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });

    const meta = ROUTES[target];
    const crumb = document.getElementById('topbarCrumb');
    if (crumb) {
      crumb.innerHTML = `<span>NEXORA TECH</span> / <strong>${meta.num} · ${ns.ui.escapeHtml(meta.label)}</strong>`;
    }

    if (updateHash && window.location.hash !== `#${target}`) {
      try {
        window.history.replaceState(null, '', `#${target}`);
      } catch (_) {
        window.location.hash = target;
      }
    }

    closeMobileSidebar();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function bootstrap() {
    // Initialize all 8 modules
    ns.modules.company.init();
    ns.modules.matrix.init();
    ns.modules.pauses.init();
    ns.modules.gallery.init();
    ns.modules.glossary.init();
    ns.modules.legal.init();
    ns.modules.workstation.init();
    ns.modules.qa.init();

    // Sidebar navigation
    document.querySelectorAll('.nav-link[data-route]').forEach((btn) => {
      btn.addEventListener('click', () => navigate(btn.getAttribute('data-route')));
    });

    // Mobile drawer toggle
    const menuBtn = document.getElementById('mobileMenuBtn');
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('sidebarBackdrop');
    if (menuBtn && sidebar && backdrop) {
      menuBtn.addEventListener('click', () => {
        const open = sidebar.classList.toggle('is-open');
        backdrop.classList.toggle('is-open', open);
      });
      backdrop.addEventListener('click', closeMobileSidebar);
    }

    // Topbar timer button jumps directly to Module 03
    const topTimerBtn = document.getElementById('topbarTimerBtn');
    if (topTimerBtn) {
      topTimerBtn.addEventListener('click', () => navigate('pausas'));
    }

    // Shared slide-over drawer close interactions
    const drawerClose = document.getElementById('drawerCloseBtn');
    const drawerBackdrop = document.getElementById('drawerBackdrop');
    if (drawerClose) drawerClose.addEventListener('click', () => ns.ui.closeDrawer());
    if (drawerBackdrop) drawerBackdrop.addEventListener('click', () => ns.ui.closeDrawer());

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        ns.ui.closeDrawer();
        closeMobileSidebar();
      }
    });

    // Hash routing sync
    window.addEventListener('hashchange', () => {
      const hashRoute = window.location.hash.replace(/^#/, '');
      if (ROUTES[hashRoute] && hashRoute !== currentRoute) {
        navigate(hashRoute, false);
      }
    });

    const initialHash = window.location.hash.replace(/^#/, '');
    navigate(ROUTES[initialHash] ? initialHash : 'empresa', false);
  }

  ns.app = { navigate };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})(window.NexoraSST);
