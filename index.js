import express from "express";
import fs from "fs";

const app = express();

app.use(express.json());

const archivo = "./db.json";

//=========================
// Leer archivo
//=========================

function leerDatos(){

    const datos = fs.readFileSync(archivo,"utf-8");

    return JSON.parse(datos);

}

//=========================
// Guardar archivo
//=========================

function guardarDatos(datos){

    fs.writeFileSync(
        archivo,
        JSON.stringify(datos,null,2)
    );

}

//=========================
// GET TODOS
//=========================

app.get("/usuarios",(req,res)=>{

    const datos = leerDatos();

    res.json(datos.usuarios);

});

//=========================
// GET POR ID
//=========================

app.get("/usuarios/:id",(req,res)=>{

    const datos = leerDatos();

    const id = parseInt(req.params.id);

    const usuario = datos.usuarios.find(
        u=>u.id===id
    );

    if(!usuario){

        return res.status(404).json({

            mensaje:"Usuario no encontrado"

        });

    }

    res.json(usuario);

});

//=========================
// POST
//=========================

app.post("/usuarios",(req,res)=>{

    const datos = leerDatos();

    const nuevoUsuario={

        id: datos.usuarios.length+1,

        usuario:req.body.usuario,

        password:req.body.password,

        rol:req.body.rol

    };

    datos.usuarios.push(nuevoUsuario);

    guardarDatos(datos);

    res.status(201).json({

        mensaje:"Usuario agregado",

        nuevoUsuario

    });

});

//=========================
// PUT
//=========================

app.put("/usuarios/:id",(req,res)=>{

    const datos = leerDatos();

    const id = parseInt(req.params.id);

    const usuario = datos.usuarios.find(
        u=>u.id===id
    );

    if(!usuario){

        return res.status(404).json({

            mensaje:"No existe"

        });

    }

    usuario.usuario=req.body.usuario;
    usuario.password=req.body.password;
    usuario.rol=req.body.rol;

    guardarDatos(datos);

    res.json({

        mensaje:"Usuario actualizado",

        usuario

    });

});

//=========================
// DELETE
//=========================

app.delete("/usuarios/:id",(req,res)=>{

    const datos = leerDatos();

    const id=parseInt(req.params.id);

    const nuevaLista=datos.usuarios.filter(
        u=>u.id!==id
    );

    datos.usuarios=nuevaLista;

    guardarDatos(datos);

    res.json({

        mensaje:"Usuario eliminado"

    });

});

app.listen(3000,()=>{

    console.log("Servidor iniciado en puerto 3000");

});