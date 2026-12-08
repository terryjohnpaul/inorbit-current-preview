const mallPicker = document.querySelector('#inorbit-mall-picker');
const mallSelect = mallPicker.querySelector('select');
const mallNames = document.querySelectorAll('[data-mall-name]');
const planLinks = document.querySelectorAll('[data-plan-mall]');
const locationKey = 'inorbit-preview-mall';

function displayMall(mall) {
    if (!mall?.dataset.page) return;

    mallNames.forEach((label) => {
        label.textContent = mall.textContent;
    });
    planLinks.forEach((link) => {
        link.href = mall.dataset.page;
    });
}

mallSelect.value = localStorage.getItem(locationKey) || '';
displayMall(mallSelect.selectedOptions[0]);

document.querySelectorAll('[data-choose-mall]').forEach((button) => {
    button.addEventListener('click', () => {
        document.querySelector('c-mobile-menu.is-open')?.deactivate();
        mallSelect.value = localStorage.getItem(locationKey) || '';
        mallPicker.returnValue = '';
        mallPicker.showModal();
    });
});

mallPicker.addEventListener('close', () => {
    if (mallPicker.returnValue !== 'confirm') return;

    localStorage.setItem(locationKey, mallSelect.value);
    displayMall(mallSelect.selectedOptions[0]);
});
