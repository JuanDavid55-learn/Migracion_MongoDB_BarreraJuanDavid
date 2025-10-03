// crear y seleccionar la base de datos
use ('VictimasMinas');

// crear la coleccion. como la lista es demaciado laraga, para realizar la activad se insertara solo una parte
/*db.Victimas_minas_colombia.insertMany([
    {
        "departamento": "ANTIOQUIA",
        "codigodanedepartamento": 5,
        "municipio": "GRANADA",
        "codigodanemunicipio": "5,313",
        "tipoarea": "Rural",
        "sitio": "Sin información",
        "ano": 2006,
        "mes": 1,
        "rangoedad": "Mayor de 18 años",
        "grupoetnico": "no",
        "condicion": "Civil",
        "estado": "Herido",
        "genero": "Hombre",
        "tipoevento": "Sin informacion",
        "Ubicación": "(6.143703, -75.185183)",
        "Actividad": "Pasando, estando cerca"
    },
    {
        "departamento": "CAQUETA",
        "codigodanedepartamento": 18,
        "municipio": "MONTAÑITA",
        "codigodanemunicipio": "18,410",
        "tipoarea": "Rural",
        "sitio": "Sin información",
        "ano": 2009,
        "mes": 12,
        "rangoedad": "Mayor de 18 años",
        "grupoetnico": "no",
        "condicion": "Civil",
        "estado": "Herido",
        "genero": "Hombre",
        "tipoevento": "Sin informacion",
        "Ubicación": "(1.49494421255, -75.4630895064)",
        "Actividad": "Erradicador manual - PCI"
    },
    {
        "departamento": "BOLIVAR",
        "codigodanedepartamento": 13,
        "municipio": "ARENAL",
        "codigodanemunicipio": "13,042",
        "tipoarea": "Rural",
        "sitio": "Sin información",
        "ano": 2023,
        "mes": 2,
        "rangoedad": "Mayor de 18 años",
        "grupoetnico": "no",
        "condicion": "Civil",
        "estado": "Herido",
        "genero": "Hombre",
        "tipoevento": "Campo",
        "Ubicación": "(8.47139540671, -73.9427278067)",
        "Actividad": "Agricultura"
    },
    {
        "departamento": "BOLIVAR",
        "codigodanedepartamento": 13,
        "municipio": "ARENAL",
        "codigodanemunicipio": "13,042",
        "tipoarea": "Rural",
        "sitio": "Sin información",
        "ano": 2023,
        "mes": 2,
        "rangoedad": "Mayor de 18 años",
        "grupoetnico": "no",
        "condicion": "Civil",
        "estado": "Herido",
        "genero": "Hombre",
        "tipoevento": "Campo",
        "Ubicación": "(8.47139540671, -73.9427278067)",
        "Actividad": "Agricultura"
    },
    {
        "departamento": "PUTUMAYO",
        "codigodanedepartamento": 86,
        "municipio": "PUERTO ASÍS",
        "codigodanemunicipio": "86,568",
        "tipoarea": "Rural",
        "sitio": "Sin información",
        "ano": 2008,
        "mes": 4,
        "rangoedad": "Mayor de 18 años",
        "grupoetnico": "no",
        "condicion": "Civil",
        "estado": "Muerto",
        "genero": "Hombre",
        "tipoevento": "Sin informacion",
        "Ubicación": "(0.502569, -76.49818)",
        "Actividad": "Erradicador manual - PCI"
    },
    {
        "departamento": "META",
        "codigodanedepartamento": 50,
        "municipio": "VISTA HERMOSA",
        "codigodanemunicipio": "50,859",
        "tipoarea": "Rural",
        "sitio": "Sin información",
        "ano": 2008,
        "mes": 9,
        "rangoedad": "Mayor de 18 años",
        "grupoetnico": "no",
        "condicion": "Civil",
        "estado": "Herido",
        "genero": "Hombre",
        "tipoevento": "Sin informacion",
        "Ubicación": "(2.879736, -73.751369)",
        "Actividad": "Agricultura"
    },
    {
        "departamento": "PUTUMAYO",
        "codigodanedepartamento": 86,
        "municipio": "PUERTO ASÍS",
        "codigodanemunicipio": "86,568",
        "tipoarea": "Rural",
        "sitio": "Sin información",
        "ano": 2008,
        "mes": 4,
        "rangoedad": "Mayor de 18 años",
        "grupoetnico": "no",
        "condicion": "Civil",
        "estado": "Muerto",
        "genero": "Hombre",
        "tipoevento": "Sin informacion",
        "Ubicación": "(0.502569, -76.49818)",
        "Actividad": "Erradicador manual - PCI"
    },
    {
        "departamento": "META",
        "codigodanedepartamento": 50,
        "municipio": "VISTA HERMOSA",
        "codigodanemunicipio": "50,859",
        "tipoarea": "Rural",
        "sitio": "Sin información",
        "ano": 2008,
        "mes": 9,
        "rangoedad": "Mayor de 18 años",
        "grupoetnico": "no",
        "condicion": "Civil",
        "estado": "Herido",
        "genero": "Hombre",
        "tipoevento": "Sin informacion",
        "Ubicación": "(2.879736, -73.751369)",
        "Actividad": "Agricultura"
    },
    {
        "departamento": "NARIÑO",
        "codigodanedepartamento": 52,
        "municipio": "POLICARPA",
        "codigodanemunicipio": "52,586",
        "tipoarea": "Rural",
        "sitio": "Vereda San Juan",
        "ano": 2007,
        "mes": 11,
        "rangoedad": "Mayor de 18 años",
        "grupoetnico": "no",
        "condicion": "Civil",
        "estado": "Herido",
        "genero": "Hombre",
        "tipoevento": "Sin informacion",
        "Ubicación": "(1.671028, -77.456872)",
        "Actividad": "Agricultura"
    },
    {
        "departamento": "ANTIOQUIA",
        "codigodanedepartamento": 5,
        "municipio": "SAN CARLOS",
        "codigodanemunicipio": "5,679",
        "tipoarea": "Rural",
        "sitio": "Corregimiento El Jordán",
        "ano": 2006,
        "mes": 7,
        "rangoedad": "Mayor de 18 años",
        "grupoetnico": "no",
        "condicion": "Civil",
        "estado": "Herido",
        "genero": "Hombre",
        "tipoevento": "Sin informacion",
        "Ubicación": "(6.182537, -74.992046)",
        "Actividad": "Pasando, estando cerca"
    },
]);*/

//realizamos las colecciones para las tablas temporares segun el modelo logico
//db.createCollection("departamentos");
//db.createCollection("municipios");
//db.createCollection("hechos");
//db.createCollection("ubicaciones");
// poblar departamento
/*db.Victimas_minas_colombia.aggregate([
    {
        $group: {
            _id: "$codigodanedepartamento",
            nombre_depart: { $first: "$departamento" }
        }
    },
    {
        $project: {
            codigodanedepartamento: "$_id",
            nombre_depart: 1,
            _id: 0
        }
    },
    {
        $merge: {
            into: "departamentos",
            on: "_id",
            whenMatched:"merge",
            whenNotMatched: 'insert'
        }
    }
]);
db.departamentos.find();*/

// poblar municipio
/*db.Victimas_minas_colombia.aggregate([
    {
        $group: {
            _id: "$codigodanemunicipio",
            nombre_munic: { $first: "$municipio" }
        }
    },
    {
        $project: {
            codigodanemunicipio: "$_id",
            nombre_munic: 1,
            _id: 0
        }
    },
    {
        $merge: {
            into: "municipios",
            on: "_id",
            whenMatched:"merge",
            whenNotMatched: 'insert'
        }
    }
]);
db.municipios.find();*/

// poblar hechos
db.Victimas_minas_colombia.aggregate([
    {
        $group: {
            tipoarea: {$first: "$tipoarea"},
            sitio: {$first: "$sitio"},
            ano: 2006,
            mes: 7,
            rangoedad: "Mayor de 18 años",
            grupoetnico: "no",
            condicion: "Civil",
            estado: "Herido",
            genero: "Hombre",
            tipoevento: "Sin informacion",
        }
    },
    {
        $project: {
            "tipoarea": "Rural",
        "sitio": "Corregimiento El Jordán",
        "ano": 2006,
        "mes": 7,
        "rangoedad": "Mayor de 18 años",
        "grupoetnico": "no",
        "condicion": "Civil",
        "estado": "Herido",
        "genero": "Hombre",
        "tipoevento": "Sin informacion",
            _id: 1
        }
    },
    {
        $merge: {
            into: "hechos",
            on: "_id",
            whenMatched:"merge",
            whenNotMatched: 'insert'
        }
    }
]);
db.hechos.find();

// revisar la coleccion Victimas_minas_colombia
// db.Victimas_minas_colombia.find();