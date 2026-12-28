export function initializeFinancialPlanning(root) {
const tabs = [...root.querySelectorAll('[data-scenario]')], rows = [...root.querySelectorAll('.scenario-table tbody tr')], bars = [...root.querySelectorAll('.scenario-bar')];
        const values = [250000, 114000, 214000, 167080];
        function setScenario(i) { tabs.forEach((t, j) => t.setAttribute('aria-pressed', String(j === i))); rows.forEach((r, j) => r.classList.toggle('highlight', j === i)); bars.forEach((b, j) => b.classList.toggle('active', j === i)); root.querySelector('#scenario-label').textContent = tabs[i].textContent; root.querySelector('#scenario-value').textContent = values[i].toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }); root.querySelector('#scenario-change').textContent = i === 0 ? 'Current position' : ((values[i] - values[0]) / values[0] * 100).toFixed(1) + '% vs current position'; }
        tabs.forEach((t, i) => t.addEventListener('click', () => setScenario(i))); setScenario(0);
        const menu = root.querySelector('.hamburger'), nav = root.querySelector('#nav'); if (menu && nav) { menu.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); menu.textContent = open ? '?' : '?'; }); nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); menu.textContent = '?'; })); }

        /* Services explorer: full text remains present in HTML; tabs enhance navigation. */
        const serviceTabs = [...root.querySelectorAll('.service-tab')], servicePanels = [...root.querySelectorAll('.service-detail')], serviceList = root.querySelector('.service-list');
        function chooseService(i, focus = false) {
            serviceTabs.forEach((tab, j) => { tab.setAttribute('aria-selected', String(j === i)); tab.tabIndex = j === i ? 0 : -1; servicePanels[j].hidden = j !== i; });
            if (focus) serviceTabs[i].focus();
            if (serviceList.scrollWidth > serviceList.clientWidth) { const tab = serviceTabs[i]; serviceList.scrollLeft = tab.offsetLeft - serviceList.offsetLeft - 9; }
        }
        serviceTabs.forEach((tab, i) => {
            tab.addEventListener('click', () => chooseService(i));
            tab.addEventListener('keydown', e => { const n = serviceTabs.length; const map = { ArrowDown: (i + 1) % n, ArrowRight: (i + 1) % n, ArrowUp: (i - 1 + n) % n, ArrowLeft: (i - 1 + n) % n, Home: 0, End: n - 1 }; if (Object.prototype.hasOwnProperty.call(map, e.key)) { e.preventDefault(); chooseService(map[e.key], true); } });
        });
        function serviceOrientation() { serviceList.setAttribute('aria-orientation', matchMedia('(max-width: 780px)').matches ? 'horizontal' : 'vertical') }
        serviceOrientation(); window.addEventListener('resize', serviceOrientation);
        chooseService(0);

        const diagnostics = [...root.querySelectorAll('.diagnostic-item')];
        diagnostics.forEach(item => item.addEventListener('toggle', () => { if (item.open) diagnostics.forEach(other => { if (other !== item) other.open = false; }); }));

        const perspectiveTabs = [...root.querySelectorAll('.perspective-tab')], perspectiveSlides = [...root.querySelectorAll('.perspective-slide')];
        let perspectiveIndex = 0;
        function setPerspective(i, focus = false) {
            perspectiveIndex = (i + perspectiveTabs.length) % perspectiveTabs.length;
            perspectiveTabs.forEach((tab, j) => { const active = perspectiveIndex === j; tab.setAttribute('aria-selected', String(active)); tab.tabIndex = active ? 0 : -1; perspectiveSlides[j].hidden = !active; });
            if (focus) perspectiveTabs[perspectiveIndex].focus();
        }
        perspectiveTabs.forEach((tab, i) => {
            tab.addEventListener('click', () => setPerspective(i));
            tab.addEventListener('keydown', e => { const map = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: perspectiveTabs.length - 1 }; if (Object.prototype.hasOwnProperty.call(map, e.key)) { e.preventDefault(); setPerspective(map[e.key], true); } });
        });
        root.querySelector('.perspective-prev').addEventListener('click', () => setPerspective(perspectiveIndex - 1));
        root.querySelector('.perspective-next').addEventListener('click', () => setPerspective(perspectiveIndex + 1));
        setPerspective(0);

}
