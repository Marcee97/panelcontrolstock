import { API_URL } from "../config.js"
export const DescontarRepuestos = ({id}) => {
    const descontarRepusto = async() => {
       const respuesta = await fetch(`${API_URL}/repuestos/${id}`,{
        method: "PATCH"
    })
    const data = await respuesta.json();
    console.log(data, "respuesta desde descontar repuesto")
    }
  return (
    <>
    <button onClick={descontarRepusto}>-</button>
    </>
  )
}
