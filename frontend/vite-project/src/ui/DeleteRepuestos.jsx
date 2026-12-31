
export const DeleteRepuestos = ({id}) => {
    const API_URL = import.meta.env.VITE_API_URL;

// const respuesta = await fetch(`${API_URL}/repuestos`);
const ejecutarDelete = async()=>{

    const respuesta = await fetch(`${API_URL}/repuestos/${id}`,{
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
