const API_URL = 'http://localhost:3000/api/leads';
const leadsContainer = document.getElementById('leads-container');

document.addEventListener('DOMContentLoaded', () => {
    fetchLeads();
});

async function fetchLeads() {
    try {
        const response = await fetch(API_URL);
        const leads = await response.json();
        displayLeads(leads);
    } catch (error) {
        console.error('Error fetching leads:', error);
        leadsContainer.innerHTML = '<p class="text-danger">Failed to load leads.</p>';
    }
}


function displayLeads(leads) {
    leadsContainer.innerHTML = '';

    leads.forEach(lead => {
        let statusClass = 'status-New';
        if(lead.status === 'Sold') statusClass = 'status-Sold';
        if(lead.status === 'Not Sold') statusClass = 'status-NotSold';

        const leadCard = `
            <div class="col-md-4">
                <div class="lead-card">
                    <div class="d-flex justify-content-between align-items-center mb-3">
                        <h5 class="card-title mb-0">${lead.name}</h5>
                        <span class="badge ${statusClass}">${lead.status}</span>
                    </div>
                    <p class="text-muted mb-1">📧 ${lead.email}</p>
                    <p class="text-muted mb-3">📞 ${lead.phone}</p>
                    
                    <div class="d-grid gap-2 d-md-block">
                        <a href="tel:${lead.phone}" class="btn btn-outline-primary btn-sm">Call</a>
                        <a href="mailto:${lead.email}" class="btn btn-outline-secondary btn-sm">Email</a>
                    </div>
                    <hr>
                    <p class="small text-muted mb-1">Mark as:</p>
                    <button onclick="updateStatus(${lead.id}, 'Sold')" class="btn btn-success btn-sm">Sold</button>
                    <button onclick="updateStatus(${lead.id}, 'Not Sold')" class="btn btn-danger btn-sm">Not Sold</button>
                </div>
            </div>
        `;
        leadsContainer.innerHTML += leadCard;
    });
}

async function updateStatus(id, newStatus) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ status: newStatus })
        });

        if (response.ok) {
            fetchLeads(); 
        } else {
            alert('Error updating status');
        }
    } catch (error) {
        console.error('Error:', error);
    }
}