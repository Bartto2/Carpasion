let editMode = false;
let selectedElement = null;
let contentData = [];

document.querySelectorAll('.editable-box').forEach(el => {
    const editControls = document.createElement('div');
    editControls.className = 'edit-controls';
    editControls.innerHTML = `
        <button class="control-btn" onclick="editElement(this)">✏️ Editar</button>
        <button class="control-btn delete" onclick="deleteElement(this)">🗑️</button>
    `;
    el.appendChild(editControls);
});
    
// Toggle Edit Mode
document.getElementById('toggleEditMode').addEventListener('click', function() {
  editMode = !editMode;
  const container = document.getElementById('mainContent');
  const saveBtn = document.getElementById('saveChanges');
  
  if (editMode) {
    container.classList.add('edit-mode');
    this.classList.add('active');
    this.textContent = '🔒 Desactivar Edición';
    saveBtn.style.display = 'block';
    showNotification('Modo edición activado');
  } else {
    container.classList.remove('edit-mode');
    this.classList.remove('active');
    this.textContent = '🎨 Activar Edición';
    saveBtn.style.display = 'none';
    document.getElementById('propertiesPanel').classList.remove('visible');
    if (selectedElement) {
      selectedElement.classList.remove('selected');
      selectedElement = null;
    }
    showNotification('Modo edición desactivado');
  }
});

// Edit Element
function editElement(button) {
  if (!editMode) return;
  
  const box = button.closest('.editable-box');
  
  // Deselect previous
  if (selectedElement) {
    selectedElement.classList.remove('selected');
  }
  
  // Select new
  selectedElement = box;
  box.classList.add('selected');
  
  // Show properties panel
  showProperties(box);
}

// Show Properties Panel
function showProperties(box) {
  const panel = document.getElementById('propertiesPanel');
  const content = document.getElementById('propertiesContent');
  
  const type = box.tagName.toLowerCase();
  
  let html = '';
  
  if (type === 'li') {
    const li = box.querySelector('li');
    const a = box.querySelector('a');
    
    html = `
      <div class="property-group">
        <label>Subtítulo</label>
        <textarea id="prop-title">${a.textContent}</textarea>
      </div>
      <div class="property-group">
        <label>Color de Fondo</label>
        <div class="color-picker-group">
          <input type="color" id="prop-bg" value="black">
        </div>
      </div>
      <button class="apply-btn" onclick="applyHeroProperties()">✓ Aplicar Cambios</button>
    `;
  } else if (type === 'card') {
    const h3 = box.querySelector('h3');
    const p = box.querySelector('p');
    
    html = `
      <div class="property-group">
        <label>Título de la Tarjeta</label>
        <input type="text" id="prop-title" value="${h3.textContent}">
      </div>
      <div class="property-group">
        <label>Contenido</label>
        <textarea id="prop-text">${p.textContent}</textarea>
      </div>
      <div class="property-group">
        <label>Color de Fondo</label>
        <div class="color-picker-group">
          <input type="color" id="prop-bg" value="#f8f9ff">
          <input type="text" id="prop-bg-text" value="${box.style.background || '#f8f9ff'}">
        </div>
      </div>
      <div class="property-group">
        <label>Color del Título</label>
        <div class="color-picker-group">
          <input type="color" id="prop-color" value="#667eea">
        </div>
      </div>
      <button class="apply-btn" onclick="applyCardProperties()">✓ Aplicar Cambios</button>
    `;
  } else {
    const h2 = box.querySelector('h2');
    const p = box.querySelector('p');
    
    html = `
      <div class="property-group">
        <label>Título</label>
        <input type="text" id="prop-title" value="${h2 ? h2.textContent : ''}">
      </div>
      <div class="property-group">
        <label>Contenido</label>
        <textarea id="prop-text">${p ? p.textContent : ''}</textarea>
      </div>
      <div class="property-group">
        <label>Tamaño del Título</label>
        <select id="prop-heading-size">
          <option value="h2" ${h2 && h2.tagName === 'H2' ? 'selected' : ''}>H2 - Grande</option>
          <option value="h3" ${h2 && h2.tagName === 'H3' ? 'selected' : ''}>H3 - Mediano</option>
          <option value="h4" ${h2 && h2.tagName === 'H4' ? 'selected' : ''}>H4 - Pequeño</option>
        </select>
      </div>
      <div class="property-group">
        <label>Color de Fondo</label>
        <div class="color-picker-group">
          <input type="color" id="prop-bg" value="#ffffff">
          <input type="text" id="prop-bg-text" value="${box.style.background || 'transparent'}">
        </div>
      </div>
      <button class="apply-btn" onclick="applyTextProperties()">✓ Aplicar Cambios</button>
    `;
  }
  
  content.innerHTML = html;
  panel.classList.add('visible');
}

// Apply Properties Functions
function applyHeroProperties() {
  if (!selectedElement) return;
  const headerTitle = selectedElement.querySelector('a');
  const bg = document.getElementById('prop-bg').value;
  
  headerTitle.textContent = document.getElementById('prop-title').value;
  selectedElement.style.background = bg;
  
  showNotification('✓ Cambios aplicados');
}

function applyCardProperties() {
  if (!selectedElement) return;
  
  const h3 = selectedElement.querySelector('h3');
  const p = selectedElement.querySelector('p');
  const bg = document.getElementById('prop-bg-text').value;
  const color = document.getElementById('prop-color').value;
  
  h3.textContent = document.getElementById('prop-title').value;
  p.textContent = document.getElementById('prop-text').value;
  selectedElement.style.background = bg;
  h3.style.color = color;
  
  showNotification('✓ Cambios aplicados');
}

function applyTextProperties() {
  if (!selectedElement) return;
  
  const title = document.getElementById('prop-title').value;
  const text = document.getElementById('prop-text').value;
  const headingSize = document.getElementById('prop-heading-size').value;
  const bg = document.getElementById('prop-bg-text').value;
  
  let heading = selectedElement.querySelector('h2, h3, h4');
  
  if (heading) {
    const newHeading = document.createElement(headingSize);
    newHeading.textContent = title;
    heading.replaceWith(newHeading);
  }
  
  const p = selectedElement.querySelector('p');
  if (p) {
    p.textContent = text;
  }
  
  selectedElement.style.background = bg;
  
  showNotification('✓ Cambios aplicados');
}

// Delete Element
function deleteElement(button) {
  if (!editMode) return;
  
  if (confirm('¿Estás seguro de que quieres eliminar este elemento?')) {
    const box = button.closest('.editable-box');
    if (box === selectedElement) {
      selectedElement = null;
      document.getElementById('propertiesPanel').classList.remove('visible');
    }
    box.remove();
    showNotification('🗑️ Elemento eliminado');
  }
}


// Save Changes
document.getElementById('saveChanges').addEventListener('click', function() {
  // Simulate save to localStorage
  const content = document.getElementById('contentContainer').innerHTML;
  localStorage.setItem('carpasion_content', content);
  showNotification('💾 Cambios guardados correctamente');
});


// Copy HTML
function copyHTML() {
  const textarea = document.getElementById('exportTextarea');
  textarea.select();
  document.execCommand('copy');
  showNotification('📋 HTML copiado al portapapeles');
}

// Close Modal
function closeModal() {
  document.getElementById('exportModal').classList.remove('active');
}

// Show Notification
function showNotification(message) {
  const notification = document.getElementById('notification');
  notification.textContent = message;
  notification.classList.add('visible');
  
  setTimeout(() => {
    notification.classList.remove('visible');
  }, 3000);
}

// Load saved content on page load
window.addEventListener('DOMContentLoaded', function() {
  const savedContent = localStorage.getItem('carpasion_content');
  if (savedContent) {
    // Optional: Load saved content
    // document.getElementById('contentContainer').innerHTML = savedContent;
  }
});

// Close properties panel when clicking outside
document.addEventListener('click', function(e) {
  const panel = document.getElementById('propertiesPanel');
  const isClickInside = panel.contains(e.target) || 
                       e.target.closest('.edit-controls') ||
                       e.target.closest('.editable-box');
  
  if (!isClickInside && editMode && panel.classList.contains('visible')) {
    panel.classList.remove('visible');
    if (selectedElement) {
      selectedElement.classList.remove('selected');
      selectedElement = null;
    }
  }
});
