const API = "http://localhost:4000/api/search";

// Helper: show/hide spinner
function showSpinner() {
  document.getElementById("spinner").style.display = "block";
}
function hideSpinner() {
  document.getElementById("spinner").style.display = "none";
}

async function search() {
  const q = document.getElementById('searchBox').value.trim();
  const container = document.getElementById('results');
  container.innerHTML = "";

  if (!q) return alert('Please enter a name, email, phone, or website.');

  showSpinner(); // show spinner

  try {
    const res = await fetch(`${API}?q=${encodeURIComponent(q)}`);
    const data = await res.json();

    hideSpinner(); // hide spinner after response

    if (data.length === 0) {
      container.innerHTML = `<p class="text-center text-muted">No results found.</p>`;
      return;
    }

    data.forEach(p => {
      container.innerHTML += `
        <div class="col-md-4">
          <div class="card shadow-sm h-100">
            <img src="${p.image || 'https://via.placeholder.com/300'}" class="card-img-top profile-img" alt="Profile Image">
            <div class="card-body">
              <h5 class="card-title">${p.name}</h5>
              <p class="card-text small">${p.bio || 'No description available.'}</p>
              <ul class="list-unstyled mb-3 small">
                <li><i class="bi bi-envelope"></i> <strong>Email:</strong> ${p.email || 'N/A'}</li>
                <li><i class="bi bi-telephone"></i> <strong>Phone:</strong> ${p.phone || 'N/A'}</li>
                <li><i class="bi bi-link-45deg"></i> <strong>Website:</strong> 
                  ${p.website ? `<a href="${p.website}" target="_blank">${p.website}</a>` : 'N/A'}
                </li>
              </ul>
              <a href="${p.source}" target="_blank" class="btn btn-outline-primary btn-sm">
                <i class="bi bi-box-arrow-up-right"></i> View Source
              </a>
            </div>
          </div>
        </div>
      `;
    });
  } catch (err) {
    console.error(err);
    hideSpinner();
    alert("❌ Error fetching results. Please try again.");
  }
}

async function crawl() {
  const url = document.getElementById('crawlUrl').value.trim();
  if (!url) return alert("Enter a public URL");

  showSpinner(); // show spinner

  try {
    const res = await fetch(`${API}/crawl`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url })
    });

    const data = await res.json();
    hideSpinner(); // hide spinner after response

    if (data.success) {
      alert(`✅ Successfully crawled: ${data.data.name}`);
    } else {
      alert("❌ Failed to crawl. Check the URL or server logs.");
    }
  } catch (err) {
    console.error(err);
    hideSpinner();
    alert("⚠️ Network or server error while crawling.");
  }
}
