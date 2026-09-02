import React , {useState} from "react";
import ReactDOM from "react-dom";
/*function Form() {
    function onInputChange(event) {
        console.log(event.target.value);
    }
    return (
        <div>
            <form>
                <label>Enter text</label>
                <input type="text" onChange={onInputChange}/>
            </form>
        </div>
    );
}*/

function Form(){
    const [inputValue , setInpuValue] = useState("")

    return(
        <div>
            <form>
                <label>Enter text</label>
                <input 
                type="text" 
                value={inputValue} 
                onChange={(e) => setInpuValue(e.target.value)}
                />
            </form>
            <br/>
            <div>
                Entered value : {inputValue}
            </div>
        </div>
    );
}
export default Form;