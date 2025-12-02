import { useState } from "react"
import "./chipInput.css"

const ChipInput = () => {

  const [chipArr, setChipArr] = useState([])
  const [chipValue, setChipValue] = useState("")

  const handleChange = (e) => {
    const value = e.target.value.trim()
    setChipValue(value)
  }

  const handleEnter = (e) => {
    if(e.key === "Enter" && chipValue !== ""){
      setChipArr([...chipArr, chipValue])
      setChipValue("")
    }
  }

  const handleRemove = (items, index) =>{
    if(chipArr.includes(items)){
      setChipArr(prev => {
        return prev.filter((_, ind) => ind !== index)
      })
    }
  }

  console.log(chipArr, "chipArr")

  
  return (
    <div className="chip-input-container">
      <p>Chip Input</p>
      <input type="text" onChange={handleChange} value={chipValue} onKeyDown={handleEnter} />
      <div className="chip-container">
        {
          chipArr.map((items, index) => {
            return (
              <div className="chip-section">
                <p>{items}</p>
                <span onClick={() => handleRemove(items, index)}>X</span>
              </div>  
            )
          })
        }
      </div>
    </div>
  )
}

export default ChipInput