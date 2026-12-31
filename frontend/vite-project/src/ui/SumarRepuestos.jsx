import { API_URL } from "../config.js"
export const SumarRepuestos = ({id}) => {
 const sumarRepusto = async() => {
       const respuesta = await fetch(`${API_URL}/repuestos/sumar/${id}`,{
        method: "PATCH"
    })
    const data = await respuesta.json();
    console.log(data, "Se sumo la cantidad de respuesto seleccionado")
    }


  return (
    <>
    <button onClick={sumarRepusto}>+</button>
    </>
  )
}
