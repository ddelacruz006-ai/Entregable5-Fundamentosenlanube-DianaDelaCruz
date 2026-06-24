// DATOS DEL MENÚ
const menuItems = [
    { 
        id: 1, 
        name: "Cheescake", 
        category: "postres", 
        price: "$60", 
        image: "https://plus.unsplash.com/premium_photo-1722686461601-b2a018a4213b?q=80&w=1855&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
        description:"Delicioso cheescake de zarzamora"

    },
    
    { 
        id: 2, 
        name: "Rol de Canela", 
        category: "especialidades", 
        price: "$70", 
        image: "https://images.unsplash.com/photo-1645995575875-ea6511c9d127?q=80&w=1315&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        description:"Rico rol de canela"
     },

    { 
        id: 3, 
        name: "Brownie", 
        category: "postres", 
        price: "$25", 
        image: "https://images.unsplash.com/photo-1636743715220-d8f8dd900b87?q=80&w=985&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        description:"Rico brownie de chocolate con nuez"
     },

       { 
        id: 4, 
        name: "Café helado", 
        category: "bebidas", 
        price: "$45", 
        image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        description:"Rico café helado "
     },

       { 
        id: 5, 
        name: "Matcha latte", 
        category: "bebidas", 
        price: "$50", 
        image: "https://images.unsplash.com/photo-1582785513054-8d1bf9d69c1a?q=80&w=1335&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        description:"Rico matcha latte "
     },

     { 
        id: 6, 
        name: "Café americano", 
        category: "bebidas", 
        price: "$30", 
        image: "https://plus.unsplash.com/premium_photo-1723559972702-2659e41dbb5b?q=80&w=1336&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        description:"Nuestro clásico café americano "
     },


     { 
        id: 7, 
        name: "Pastel de zanahoria", 
        category: "postres", 
        price: "$60", 
        image: "https://plus.unsplash.com/premium_photo-1714669889975-90386fbb03e4?q=80&w=2338&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        description:"Nuestra especialidad, rico pastel de zanahoria "
     },

     { 
        id: 8, 
        name: "Tartas frutos rojos", 
        category: "especialidades", 
        price: "$70", 
        image: "https://images.unsplash.com/photo-1567941723610-db0bcb4cca67?q=80&w=2664&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        description:"Ricas tartas de frutos rojos"
     },


      { 
        id: 9, 
        name: "Tartas frutos rojos", 
        category: "postres", 
        price: "$70", 
        image: "https://images.unsplash.com/photo-1567941723610-db0bcb4cca67?q=80&w=2664&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        description:"Ricas tartas de frutos rojos"
     },


    // Agrega más platos aquí...
];

// FILTRADO DEL MENÚ
function displayMenuItems(category = 'all') {
    const menuContainer = document.querySelector('.menu-items');
    
    // Limpiar el contenedor
    menuContainer.innerHTML = '';
    
    // Filtrar elementos según la categoría
    const filteredItems = category === 'all' 
        ? menuItems 
        : menuItems.filter(item => item.category === category);
    
    // Mostrar mensaje si no hay elementos
    if (filteredItems.length === 0) {
        menuContainer.innerHTML = `
            <div class="no-items-message">
                <p>No hay elementos en esta categoría.</p>
            </div>
        `;
        return;
    }
    
    // Generar HTML para cada elemento del menú
    filteredItems.forEach(item => {
        const menuItem = document.createElement('div');
        menuItem.classList.add('menu-item');
        menuItem.dataset.category = item.category;
        
        menuItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="menu-item-content">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <span>${item.price}</span>
            </div>
        `;
        
        menuContainer.appendChild(menuItem);
    });
}

// Función para manejar los botones de filtrado
function setupFilterButtons() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remover clase active de todos los botones
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Agregar clase active al botón clickeado
            button.classList.add('active');
            
            // Obtener la categoría del botón
            const category = button.dataset.category;
            
            // Mostrar los elementos de la categoría seleccionada
            displayMenuItems(category);
        });
    });
}

// INICIALIZACIÓN
document.addEventListener('DOMContentLoaded', () => {
    displayMenuItems(); // Carga todos los elementos al inicio
    setupFilterButtons(); // Configura los eventos de los botones de filtrado
});
    
    menuContainers.forEach(container => {
        const containerCategory = container.dataset.category;
        if (category === 'all' || category === containerCategory) {
            container.innerHTML = '';
            const filteredItems = menuItems.filter(item => item.category === containerCategory);
            
            filteredItems.forEach(item => {
                container.innerHTML += `
                    <div class="menu-item">
                        <img src="img/${item.image}" alt="${item.name}">
                        <h3>${item.name} <span>${item.price}</span></h3>
                    </div>
                `;
            });
        }
    });

// SLIDER DE IMÁGENES (si lo implementas)
const slides = document.querySelectorAll('.slide');
let currentSlide = 0;

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    slides[index].classList.add('active');
}

// FORMULARIO DE RESERVAS
document.getElementById('reserva-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Reserva enviada. ¡Gracias!');
    e.target.reset();
});

// INICIALIZACIÓN
document.addEventListener('DOMContentLoaded', () => {
    displayMenuItems(); // Carga el menú al inicio
    if (slides.length > 0) showSlide(0); // Inicia el slider si existe
})

