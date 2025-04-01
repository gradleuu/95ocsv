// Store the config globally
let modalConfig = null;

// Load configuration from JSON file
async function loadModalConfig() {
  try {
    const response = await fetch('js/modals-config.json');
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    modalConfig = await response.json();
    return modalConfig;
  } catch (error) {
    console.error('Error loading modal configuration:', error);
    // Fallback to empty configuration
    return {
      types: { title: "Available Field Types", description: "", items: [] },
      classes: { title: "Available Field Classes", description: "", items: [] }
    };
  }
}

// Create modal HTML structure
function createModal(id, title, description, content) {
  const modalContainer = document.createElement('div');
  modalContainer.className = 'modal-container';
  modalContainer.id = id;

  modalContainer.innerHTML = `
    <div class="modal-overlay"></div>
    <div class="modal-content">
      <div class="modal-header">
        <h2>${title}</h2>
        <button class="modal-close">×</button>
      </div>
      <div class="modal-body">
        ${description ? `<p class="modal-description">${description}</p>` : ''}
        ${content}
      </div>
    </div>
  `;

  return modalContainer;
}

// Generate content for types modal
function generateTypesContent() {
  const config = modalConfig?.types || { items: [] };
  const types = config.items || [];

  let content = '<div class="modal-list">';
  types.forEach(type => {
    content += `
      <div class="modal-item">
        <h3>${type.name}</h3>
        <p>${type.count} fields in total</p>
        ${type.description ? `<p class="item-description">${type.description}</p>` : ''}

        ${type.enum ?
      `<div class="enum">
            <strong><pre></strong> ${type.enum.join('<br> ')}
          </div>` : '</pre>'
    }

        ${type.notes ?
      `<div class="notes">
            <em>${type.notes}</em>
          </div>` : ''
    }

        <ul class="field-list hidden">
          ${type.fields ? type.fields.map(field => `<li>${field}</li>`).join('') : ''}
        </ul>
      </div>
    `;
  });
  content += '</div>';

  return content;
}

// Generate content for classes modal
function generateClassesContent() {
  const config = modalConfig?.classes || { items: [] };
  const classes = config.items || [];

  let content = '<div class="modal-list">';
  classes.forEach(category => {
    const categoryColor = category.color || '#777777';

    content += `
      <div class="modal-item" ${category.color ? `style="border-left: 4px solid ${categoryColor}"` : ''}>
        <h3>${category.name}</h3>
        <p>${category.count} fields in total</p>

        ${category.description ?
      `<p class="item-description">${category.description}</p>` : ''
    }

        ${category.importance ?
      `<div class="importance">
            <strong>Importance:</strong> <span class="importance-${category.importance}">${category.importance}</span>
          </div>` : ''
    }

        <ul class="field-list hidden">
          ${category.fields ? category.fields.map(field => `<li>${field}</li>`).join('') : ''}
        </ul>
      </div>
    `;
  });
  content += '</div>';

  return content;
}

// Create and inject modals into the document
async function createModals() {
  await loadModalConfig();

  const typesConfig = modalConfig?.types || { title: "Available Field Types", description: "" };
  const classesConfig = modalConfig?.classes || { title: "Available Field Classes", description: "" };

  const typesModal = createModal(
    'typesModal',
    typesConfig.title,
    typesConfig.description,
    generateTypesContent()
  );

  const classesModal = createModal(
    'classesModal',
    classesConfig.title,
    classesConfig.description,
    generateClassesContent()
  );

  document.body.appendChild(typesModal);
  document.body.appendChild(classesModal);

  // Add toggle functionality for field lists
  document.querySelectorAll('.field-list-toggle').forEach(toggle => {
    toggle.addEventListener('click', function() {
      const fieldList = this.nextElementSibling;
      fieldList.classList.toggle('hidden');
      this.textContent = fieldList.classList.contains('hidden') ? 'Show fields' : 'Hide fields';
    });
  });
}

// Add event listeners for opening modals
function setupModalButtons() {
  const showTypesBtn = document.querySelector('.second-header button:first-child');
  const showClassesBtn = document.querySelector('.second-header button:last-child');

  showTypesBtn.addEventListener('click', function() {
    document.getElementById('typesModal').classList.add('active');
  });

  showClassesBtn.addEventListener('click', function() {
    document.getElementById('classesModal').classList.add('active');
  });

  // Add event listeners for closing modals
  document.addEventListener('click', function(event) {
    if (event.target.classList.contains('modal-close') || event.target.classList.contains('modal-overlay')) {
      const modalContainer = event.target.closest('.modal-container');
      if (modalContainer) {
        modalContainer.classList.remove('active');
      }
    }
  });

  // Close modals with escape key
  document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
      document.querySelectorAll('.modal-container').forEach(modal => {
        modal.classList.remove('active');
      });
    }
  });
}

// Initialize modals on page load
document.addEventListener('DOMContentLoaded', function() {
  createModals().then(() => {
    setupModalButtons();
  });
});
