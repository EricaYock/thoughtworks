/*
 * Expert Profile block
 * Renders a structured "Expert Profile" content document (authored in
 * Experience Workspace / da.live) as a styled profile card.
 *
 * Authoring: place an `expert-profile` block on the page with a single cell
 * containing a link to the profile document, e.g.
 *   | expert-profile |
 *   | /experts/ken-mugrage |
 */

// Map the structured-content field keys (the <h3> labels in the document)
// to display labels. Keys must match the schema property names.
const FIELD_LABELS = {
  'full-name': 'Full Name',
  'job-title': 'Job Title',
  headshot: 'Headshot',
  biography: 'Biography',
  'areas-of-expertise': 'Areas of Expertise',
  region: 'Region',
  'social-profile': 'Social Profile',
  'featured-publications': 'Featured Publications',
};

/**
 * Parse the da-form structured document markup into a field map.
 * The document renders each field as:
 *   <div><div><h3>field-key</h3></div><div>...value...</div></div>
 */
function parseProfile(doc) {
  const fields = {};
  const form = doc.querySelector('.expert-profile') || doc;
  form.querySelectorAll(':scope > div').forEach((row) => {
    const cells = row.querySelectorAll(':scope > div');
    if (cells.length < 2) return;
    const key = cells[0].textContent.trim();
    const valueCell = cells[1];
    const list = valueCell.querySelector('ul, ol');
    if (list) {
      fields[key] = [...list.querySelectorAll('li')].map((li) => li.textContent.trim());
    } else {
      fields[key] = valueCell.innerHTML.trim();
    }
  });
  return fields;
}

function buildCard(fields) {
  const card = document.createElement('div');
  card.className = 'expert-profile-card';

  if (fields.headshot) {
    const img = document.createElement('img');
    img.className = 'expert-profile-headshot';
    img.src = fields.headshot;
    img.alt = fields['full-name'] || 'Headshot';
    img.loading = 'lazy';
    card.append(img);
  }

  const bodyEl = document.createElement('div');
  bodyEl.className = 'expert-profile-body';

  if (fields['full-name']) {
    const name = document.createElement('h2');
    name.className = 'expert-profile-name';
    name.textContent = fields['full-name'];
    bodyEl.append(name);
  }

  if (fields['job-title'] || fields.region) {
    const meta = document.createElement('p');
    meta.className = 'expert-profile-meta';
    meta.textContent = [fields['job-title'], fields.region].filter(Boolean).join(' · ');
    bodyEl.append(meta);
  }

  if (Array.isArray(fields['areas-of-expertise']) && fields['areas-of-expertise'].length) {
    const tags = document.createElement('ul');
    tags.className = 'expert-profile-tags';
    fields['areas-of-expertise'].forEach((area) => {
      const li = document.createElement('li');
      li.textContent = area;
      tags.append(li);
    });
    bodyEl.append(tags);
  }

  if (fields.biography) {
    const bio = document.createElement('div');
    bio.className = 'expert-profile-bio';
    bio.innerHTML = fields.biography;
    bodyEl.append(bio);
  }

  if (Array.isArray(fields['featured-publications']) && fields['featured-publications'].length) {
    const heading = document.createElement('h3');
    heading.className = 'expert-profile-pubs-heading';
    heading.textContent = FIELD_LABELS['featured-publications'];
    const pubs = document.createElement('ul');
    pubs.className = 'expert-profile-pubs';
    fields['featured-publications'].forEach((pub) => {
      const li = document.createElement('li');
      li.textContent = pub;
      pubs.append(li);
    });
    bodyEl.append(heading, pubs);
  }

  if (fields['social-profile']) {
    const link = document.createElement('a');
    link.className = 'expert-profile-social';
    link.href = fields['social-profile'];
    link.textContent = 'Connect';
    link.rel = 'noopener';
    link.target = '_blank';
    bodyEl.append(link);
  }

  card.append(bodyEl);
  return card;
}

export default async function decorate(block) {
  const link = block.querySelector('a');
  const path = link ? new URL(link.href, window.location.href).pathname : null;
  block.textContent = '';

  if (!path) {
    block.innerHTML = '<p>No profile document linked.</p>';
    return;
  }

  try {
    const resp = await fetch(`${path}.plain.html`);
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const parsed = new DOMParser().parseFromString(await resp.text(), 'text/html');
    const fields = parseProfile(parsed);
    block.append(buildCard(fields));
  } catch (err) {
    block.innerHTML = '<p>Unable to load profile.</p>';
    // eslint-disable-next-line no-console
    console.error('expert-profile: failed to load', path, err);
  }
}