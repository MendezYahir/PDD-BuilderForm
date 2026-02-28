class BuilderForm{

constructor(){
this.form="";
}

addFieldName(placeholder){

this.form+=`
<div class="mb-3">
<label class="form-label">Nombre</label>
<input type="text" class="form-control" placeholder="${placeholder}">
</div>
`;

return this;
}

addFieldLastName(placeholder){

this.form+=`
<div class="mb-3">
<label class="form-label">Apellidos</label>
<input type="text" class="form-control" placeholder="${placeholder}">
</div>
`;

return this;
}

addEmail(){

this.form+=`
<div class="mb-3">
<label class="form-label">Correo</label>
<input type="email" class="form-control">
</div>
`;

return this;
}

addTelefono(){

this.form+=`
<div class="mb-3">
<label class="form-label">Telefono</label>
<input type="text" class="form-control">
</div>
`;

return this;
}

addDomicilio(){

this.form+=`
<div class="mb-3">
<label class="form-label">Domicilio</label>
<input type="text" class="form-control">
</div>
`;

return this;
}

addList(lista){

let elementos="";

for(let item of lista){
elementos+=`<li><a class="dropdown-item">${item}</a></li>`;
}

this.form+=`
<div class="dropdown mt-3">

<button class="btn btn-secondary dropdown-toggle" data-bs-toggle="dropdown">
Seleccionar
</button>

<ul class="dropdown-menu">
${elementos}
</ul>

</div>
`;

return this;
}

addButton(texto){

this.form+=`
<button class="btn btn-primary mt-3" id="btn-action-form">${texto}</button>
`;

return this;

}

build(){

return `
<div class="row">
<div class="offset-3 col-6">
${this.form}
</div>
</div>
`;

}

}