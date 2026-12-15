(() => {
  const box = document.getElementById('prompt');
  const select = document.getElementById('topic');
  const copy = document.getElementById('copy');
  const status = document.getElementById('status');
  const template = box.value;
  const refresh = () => {
    box.value = template.replace(select.options[0].text, select.selectedOptions[0].text);
    box.scrollTop = 0;
    status.textContent = '';
  };
  const id = new URLSearchParams(location.search).get('q');
  if (id && Array.from(select.options).some(option => option.value === id)) select.value = id;
  select.addEventListener('change', refresh);
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(box.value);
      status.textContent = copy.dataset.done;
    } catch {
      box.focus();
      box.select();
      box.setSelectionRange(0, box.value.length);
      status.textContent = copy.dataset.manual;
    }
  });
  refresh();
  copy.hidden = false;
  document.getElementById('choices').hidden = false;
})();
