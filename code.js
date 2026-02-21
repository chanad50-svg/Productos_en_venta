const abrirVentana = document.querySelector(".abrir--ventana");
const ventanaAbierta = document.querySelector(".ventana_container");
const cerrarVentana = document.querySelector(".ventana_box");
const irDestino = document.querySelectorAll(".list_ventana");
const header = document.querySelector(".header")
const enviarFormulario = document.querySelectorAll(".enviar--formulario");

//---------------MODAL VENTANA

const abrirModal = document.querySelectorAll(".button_buy");
const cerrarModal = document.querySelectorAll(".modal_cerrar");
const modal = document.querySelector(".modal");
const modalBox = document.querySelector(".modal_container");
const modalImg = document.querySelector(".modal_img");
const modalNombre = document.querySelector(".modal_nombre");
const modalPrecio = document.querySelector(".modal_precio");

//----------CONST INPUTS

const inputNombre = document.querySelector('input[name="nombre"]');
const inputEmail = document.querySelector('input[name="email"]');
const inputMensaje = document.querySelector('textarea[name="mensaje"]');

const inputProducto = document.getElementById("modal_producto");
const inputPrecio = document.getElementById("modal_precio");

//---------CONSTANTE SLIDER

const sliderContainer = document.querySelector(".slider_container")
const slider = document.querySelector(".slider");
const slide = document.querySelectorAll(".slide");
const dotsContainer = document.querySelector(".dots-container");

//-----------CONSTANTE EXPANDIR

document.querySelectorAll('.button--slider').forEach((btn) => {
    btn.addEventListener('click', (e) => {
        const box = btn.closest('.slider_box');
        box.classList.toggle('expanded');
        e.stopPropagation();
    });
})

document.querySelectorAll('.button_volver').forEach((btn) => {
    btn.addEventListener('click', (e) => {
        const box = e.target.closest('.slider_box');
        box.classList.remove('expanded');
        e.stopPropagation();
    })
})

//--------------LETS

let currentIndex = 0;
let interval;

let lastScroll = window.scrollY;

window.addEventListener("scroll", () => {
    const currentScroll = window.scrollY;

    if (currentScroll < lastScroll) {
        header.classList.remove("header--hidden");
        ventanaAbierta.classList.remove("header--hidden");
    } else if (currentScroll > lastScroll && currentScroll > 100) {
        header.classList.add("header--hidden");
        ventanaAbierta.classList.add("header--hidden");
    }
    lastScroll = currentScroll;
});



abrirVentana.addEventListener("click", () => {
    ventanaAbierta.classList.add("active");
    document.body.style.overflow = "hidden";
});

ventanaAbierta.addEventListener("click", () => {
    ventanaAbierta.classList.remove("active");
    document.body.style.overflow ="";
});

cerrarVentana.addEventListener("click", (e) => {
    e.stopPropagation();
});

irDestino.forEach((ir) => {
    ir.addEventListener("click", () => {
    ventanaAbierta.classList.remove("active");
    document.body.style.overflow ="";
    })
})

//------------------SLIDER

slide.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    dotsContainer.appendChild(dot);

    if (index ===0) {
        dot.classList.add("activa");
    }

    dot.setAttribute('data-index', index);
    dot.addEventListener('click', () =>{
        goToSlide(index);
    })
});

function updateSlider() {
    slider.style.transform = `translateX(${-currentIndex*100}%)`;
    updateDots();
}

function nextSlider () {
    currentIndex = (currentIndex + 1)% slide.length;
    updateSlider();
}

function prevSlider () {
    currentIndex = (currentIndex -1 + slide.length)% slide.length;
    updateSlider();
}

function goToSlide(index) {
    currentIndex = index;
    updateSlider();
    resetInterval();
}

function updateDots() {
    document.querySelectorAll('.dot').forEach((dot,index) => {
        dot.classList.toggle('activa', index === currentIndex);
    })
}

function autoSlide() {
    nextSlider();

}

interval = setInterval(autoSlide, 8000);

function resetInterval(){
    clearInterval(interval);
    interval = setInterval(autoSlide, 8000);
}

document.querySelector('.slider_container').addEventListener('click', resetInterval);

//--------------MODAL VENTANA ABRIR CERRAR



cerrarModal.forEach((d) => {
    d.addEventListener("click", () => {
        modal.classList.remove("active");
    })
});

modal.addEventListener("click", () => {
    modal.classList.remove("active");
});

modalBox.addEventListener("click", (e) => {
    e.stopPropagation();
});

//------------CREAR DENTRO DEL MODAL

const productos = [
    {
        nombre: "Headphones Elite",
        precio: "$60",
        imagen: "auricular--medium.png"
    },
    {
        nombre: "Airpods",
        precio: "$120",
        imagen: "airpods--medium.png"
    },
    {
        nombre: "SmartWatch Ultra",
        precio: "$300",
        imagen: "smartwatch--medium.png"
    },
    
];

abrirModal.forEach((btn) => {
    btn.addEventListener("click", () => {
        const index = btn.dataset.index;
        const producto = productos[index];

        modalImg.src = producto.imagen;
        modalNombre.textContent = producto.nombre;
        modalPrecio.textContent = producto.precio;

        inputProducto.value = producto.nombre;
        inputPrecio.value = producto.precio;

        modal.classList.add("active");
    });
});


//-------------ENVIAR FORMULARIO
enviarFormulario.forEach((form) =>{
    form.addEventListener("submit", (e) => {
    e.preventDefault();

    alert("Los datos se enviaron correctamente ✅");
    setTimeout(() => { 
        form.submit();

        const nombre = form.querySelector('input[name="nombre"]');
            const email = form.querySelector('input[name="email"]');
            const mensaje = form.querySelector('textarea[name="mensaje"]');

            if (nombre) nombre.value = "";
            if (email) email.value = "";
            if (mensaje) mensaje.value = "";

        localStorage.removeItem("nombre");
        localStorage.removeItem("email");
        localStorage.removeItem("mensaje");

        inputNombre.value = "";
        inputEmail.value = "";
        inputMensaje.value = "";
    }, 100);
});
});
    