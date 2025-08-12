const API_URL = 'http://localhost:3001/clients';

// Referencias a elementos
const clientsTableBody = document.querySelector('#clientsTable tbody');
const clientForm = document.getElementById('clientForm');
const clientIdInput = document.getElementById('clientId');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const addressInput = document.getElementById('address');
const identificationInput = document.getElementById('identificacion');
const cancelEditBtn = document.getElementById('cancelEdit');

let editMode = false;

// Cargar clientes
async function loadClients() {
  try {
    const res = await fetch(API_URL);
    const clients = await res.json();

    clientsTableBody.innerHTML = ''; // limpiar tabla

    clients.forEach(client => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${client.id_client}</td>
        <td>${client.name}</td>
        <td>${client.identification}</td>
        <td>${client.address || ''}</td>
        <td>${client.phone_number || ''}</td>
        <td>${client.email}</td>
        <td>
            <button class="edit" data-id="${client.id_client}">Edit</button>
            <button class="delete" data-id="${client.id_client}">Delete</button>
        </td>
      `;
      clientsTableBody.appendChild(tr);
    });
  } catch (error) {
    console.error('Error loading clients:', error);
  }
}

// Delegación de eventos para botones Edit y Delete
clientsTableBody.addEventListener('click', (e) => {
  if (e.target.classList.contains('edit')) {
    const id = e.target.dataset.id;
    editClient(parseInt(id));
  }
  if (e.target.classList.contains('delete')) {
    const id = e.target.dataset.id;
    deleteClient(parseInt(id));
  }
});

// Guardar cliente
clientForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const clientData = {
    name: nameInput.value,
    email: emailInput.value,
    phone_number: phoneInput.value,
    address: addressInput.value,
    identification: identificationInput.value
  };

  try {
    if (editMode) {
      const id = clientIdInput.value;
      await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(clientData),
      });
      alert('Client updated');
    } else {
      await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(clientData),
      });
      alert('Client created');
    }
    resetForm();
    loadClients();
  } catch (error) {
    console.error('Error saving client:', error);
  }
});

// Editar cliente
async function editClient(id) {
  try {
    const res = await fetch(`${API_URL}`);
    const clients = await res.json();
    const client = clients.find(c => c.id_client === id);

    if (!client) return alert('Client not found');

    clientIdInput.value = client.id_client;
    nameInput.value = client.name;
    emailInput.value = client.email;
    phoneInput.value = client.phone_number || '';
    addressInput.value = client.address || '';
    identificationInput.value = client.identification || '';

    editMode = true;
    cancelEditBtn.style.display = 'inline';
  } catch (error) {
    console.error('Error loading client:', error);
  }
}

// Cancelar edición
cancelEditBtn.addEventListener('click', () => {
  resetForm();
});

// Resetear formulario
function resetForm() {
  clientForm.reset();
  clientIdInput.value = '';
  editMode = false;
  cancelEditBtn.style.display = 'none';
}

// Eliminar cliente
async function deleteClient(id) {
  if (!confirm('Are you sure you want to delete this client?')) return;

  try {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    alert('Client deleted');
    loadClients();
  } catch (error) {
    console.error('Error deleting client:', error);
  }
}

// Inicializar
loadClients();