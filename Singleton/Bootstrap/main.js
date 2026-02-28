const mainContent = document.getElementById("main-content");

const lista = [
"Admin",
"Cliente",
"Invitado"
];

function formulario1(){

const builder = new BuilderForm();

const html = builder
.addFieldName("Escribe tu nombre")
.addFieldLastName("Escribe tu apellido")
.addEmail()
.addButton("Mostrar otro")
.build();

mainContent.innerHTML = html;

document
.getElementById("btn-action-form")
.addEventListener("click", formulario2);

}

function formulario2(){

const builder = new BuilderForm();

const html = builder
.addFieldName("Nombre")
.addFieldLastName("Apellidos")
.addTelefono()
.addEmail()
.addDomicilio()
.addList(lista)
.addButton("Crear y acceder")
.build();

mainContent.innerHTML = html;

}

formulario1();