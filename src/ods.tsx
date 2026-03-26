function ods(){
    enum listaODS{
        listaODS1="Fin de la pobreza",
        listaODS2="Hambre cero",
        listaODS3="Salud y bienestar",
        listaODS4="VIVA LA GUERRA",
    }

    type estadoODS = "Aprobado"|"En proceso"|"Pendiente"|"Rechazado";

    interface InterfazSostenible {
        id: number;
        ODSFav: listaODS;
        estado: estadoODS;
    }

    const odsAlumnos: InterfazSostenible[] = [
        id:1,
        ODSFav: 
    ]
    let ODSFav = listaODS.listaODS4;
    return <p> Mi ODS favorito es {ODSFav}</p>;

    const iniciativas: IniciativaSostenible[] = [​
 {​
 id: 1,​
 nombre: "Paneles Solares en Sede Central",​
 odsPrincipal: ods.EnergiaAsequible,​
 presupuesto: 50000,​
 estado: 'En Progreso',​
 toneladasCO2Ahorradas: 120​
 },​
 {​
 id: 2,​
 nombre: "Programa de Mentoring para Mujeres Tech",​
 odsPrincipal: ods,
 presupuesto: 15000,
 estado: 'Completado'
 },
 {
 id: 3,
 nombre: "Flota de vehículos eléctricos",​
 odsPrincipal: ODS.AccionPorElClima,​
 presupuesto: 80000,
 estado: 'Planifcado',​
 toneladasCO2Ahorradas: 300​
 }​
];​

}

export default ods;