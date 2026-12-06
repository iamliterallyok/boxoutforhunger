(() => {
  const list = document.querySelector('#contact-roles-list');
  if (!list) return;
  const dataUrl = new URL('./people.json', document.currentScript.src);
  fetch(dataUrl)
    .then(response => {
      if (!response.ok) throw new Error('Contact information could not be loaded');
      return response.json();
    })
    .then(people => {
      if (!Array.isArray(people)) throw new Error('People data must be a JSON array');
      const sortedPeople = [...people].sort((a, b) => (a.footerOrder ?? Number.MAX_SAFE_INTEGER) - (b.footerOrder ?? Number.MAX_SAFE_INTEGER));
      list.replaceChildren();
      sortedPeople.forEach(person => {
        const item = document.createElement('li');
        const name = document.createElement('strong');
        name.textContent = person.name || '';
        item.append(name);
        if (person.role) {
          const role = document.createElement('span');
          role.textContent = person.role;
          item.append(role);
        }
        if (person.phone || person.email) {
          const contact = document.createElement('span');
          if (person.phone) {
            const phone = document.createElement('a');
            phone.href = `tel:${person.phone}`;
            phone.textContent = person.phoneDisplay || person.phone;
            contact.append(phone);
          }
          if (person.phone && person.email) contact.append(document.createTextNode(' · '));
          if (person.email) {
            const email = document.createElement('a');
            email.href = `mailto:${person.email}`;
            email.textContent = person.email;
            contact.append(email);
          }
          item.append(contact);
        }
        list.append(item);
      });
    })
    .catch(error => console.error('Could not load footer contacts:', error));
})();