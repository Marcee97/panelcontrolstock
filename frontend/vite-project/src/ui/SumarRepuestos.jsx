
export const SumarRepuestos = ({id}) => {
 const sumarRepusto = async() => {
       const respuesta = await fetch(`http://localhost:3000/repuestos/sumar/${id}`,{
        method: "PATCH"
    })
    const data = respuesta.json
    console.log(data, "Se sumo la cantidad de respuesto seleccionado")
    }


  return (
    <>
    <button onClick={sumarRepusto}>+</button>
    </>
  )
}
