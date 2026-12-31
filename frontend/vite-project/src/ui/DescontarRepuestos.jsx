
export const DescontarRepuestos = ({id}) => {
    const descontarRepusto = async() => {
       const respuesta = await fetch(`http://localhost:3000/repuestos/${id}`,{
        method: "PATCH"
    })
    const data = respuesta.json
    console.log(data, "respuesta desde descontar repuesto")
    }
  return (
    <>
    <button onClick={descontarRepusto}>-</button>
    </>
  )
}
