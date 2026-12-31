
export const DeleteRepuestos = ({id}) => {
const ejecutarDelete = async()=>{

    const respuesta = await fetch(`http://localhost:3000/ingreso/repuestos/${id}`,{
        method: "DELETE"
    })
    const data = await respuesta.json()
    console.log(data)
}

    
  return (
    <button onClick={ejecutarDelete}>
            Eliminar
        </button>
  )
}
