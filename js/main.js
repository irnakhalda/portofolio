document.addEventListener("DOMContentLoaded", () => {
    const sections = ['hero', 'about', 'projects', 'contact'];
    
    sections.forEach(section => {
        fetch(`sections/${section}.html`)
            .then(response => response.text())
            .then(data => {
                document.getElementById(`${section}-placeholder`).innerHTML = data;
            })
            .catch(err => console.warn(`Gagal memuat section: ${section}`));
    });
});