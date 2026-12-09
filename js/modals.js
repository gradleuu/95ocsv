let modalConfig = null;

async function loadModalConfig() {
  try {
    const response = await fetch('js/modals-config.json');
    if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
    modalConfig = await response.json();
  } catch (error) {
    console.error('Unable to load reference data:', error);
    modalConfig = {
      types: { title: 'Types', description: '', items: [] },
      classes: { title: 'Classes', description: '', items: [] }
    };
  }
  return modalConfig;
}

function appendText(parent, tag, className, value) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.textContent = value;
  parent.appendChild(element);
  return element;
}

function createModalItem(item, includeImportance = false) {
  const row = document.createElement('article');
  row.className = 'modal-item';
  appendText(row, 'h3', 'modal-item-name', item.name.trim());

  if (item.description) appendText(row, 'p', 'modal-item-description', item.description);
  if (includeImportance && item.importance) {
    const importance = document.createElement('p');
    importance.className = 'modal-importance';
    importance.textContent = `Importance: ${item.importance}`;
    row.appendChild(importance);
  }
  if (Array.isArray(item.enum) && item.enum.length) {
    appendText(row, 'pre', 'modal-enum', item.enum.join('\n'));
  }
  if (item.notes) appendText(row, 'p', 'modal-notes', item.notes);

  if (Array.isArray(item.fields) && item.fields.length) {
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'field-list-toggle';
    toggle.textContent = 'Show entries';
    toggle.setAttribute('aria-expanded', 'false');

    const list = document.createElement('ul');
    list.className = 'field-list';
    list.hidden = true;
    item.fields.forEach(value => appendText(list, 'li', '', value));

    toggle.addEventListener('click', () => {
      list.hidden = !list.hidden;
      toggle.setAttribute('aria-expanded', String(!list.hidden));
      toggle.textContent = list.hidden ? 'Show entries' : 'Hide entries';
    });
    row.append(toggle, list);
  }

  return row;
}

function createModal(id, title, description, items, includeImportance = false) {
  const dialog = document.createElement('dialog');
  dialog.className = 'modal-container';
  dialog.id = id;
  dialog.setAttribute('aria-labelledby', `${id}Title`);

  const content = document.createElement('div');
  content.className = 'modal-content';
  const header = document.createElement('header');
  header.className = 'modal-header';
  const heading = appendText(header, 'h2', '', title);
  heading.id = `${id}Title`;

  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'modal-close';
  close.setAttribute('aria-label', 'Close');
  close.textContent = '×';
  close.addEventListener('click', () => dialog.close());
  header.appendChild(close);

  const body = document.createElement('div');
  body.className = 'modal-body';
  if (description) appendText(body, 'p', 'modal-description', description);

  const list = document.createElement('div');
  list.className = 'modal-list';
  items.forEach(item => list.appendChild(createModalItem(item, includeImportance)));
  body.appendChild(list);
  content.append(header, body);
  dialog.appendChild(content);

  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  return dialog;
}

async function createModals() {
  await loadModalConfig();
  const types = modalConfig.types || { title: 'Types', items: [] };
  const classes = modalConfig.classes || { title: 'Classes', items: [] };

  document.getElementById('showTypes').textContent = `Types (${(types.items || []).length})`;
  document.getElementById('showClasses').textContent = `Classes (${(classes.items || []).length})`;

  const typesModal = createModal('typesModal', types.title || 'Types', types.description || '', types.items || []);
  const classesModal = createModal('classesModal', classes.title || 'Classes', classes.description || '', classes.items || [], true);
  document.body.append(typesModal, classesModal);

  document.getElementById('showTypes').addEventListener('click', () => typesModal.showModal());
  document.getElementById('showClasses').addEventListener('click', () => classesModal.showModal());
}

document.addEventListener('DOMContentLoaded', createModals);
