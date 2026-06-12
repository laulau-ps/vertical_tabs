const tabs = document.querySelectorAll('.tab-btn');
const panes = document.querySelectorAll('.text-pane');
const slider = document.getElementById('tab-slider');

tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        panes.forEach(p => p.classList.remove('active'));

        tab.classList.add('active');
        const index = tab.getAttribute('data-index');
        panes[index].classList.add('active');

        slider.style.top = (index * 60) + 'px';
    });
});