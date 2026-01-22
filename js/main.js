document.addEventListener("DOMContentLoaded", () => {
    const sections = ['hero', 'about', 'projects', 'contact'];
    
    sections.forEach(section => {
        fetch(`sections/${section}.html`)
            .then(response => response.text())
            .then(data => {
                const target = document.getElementById(`${section}-placeholder`);
                
                if (target) {
                    target.innerHTML = data;
                    
                    // Tambahkan animasi fade in sederhana sesuai permintaan
                    target.classList.add('opacity-0', 'transition-opacity', 'duration-1000');
                    
                    // Trigger animasi setelah konten berhasil dimasukkan
                    setTimeout(() => {
                        target.classList.remove('opacity-0');
                    }, 100);
                }
            })
            .catch(err => console.warn(`Gagal memuat section: ${section}`, err));
    });
});