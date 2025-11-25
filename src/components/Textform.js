import React, {useState} from 'react'

export default function Textform(props) {
  const [text, setText] = useState("");
  const handleClick = () => {
    let newText = text.toUpperCase();
    setText(newText);
    props.showAlert("Text converted to Uppercase", "success")
  }
  const handleLowerClick = () => {
    let newText = text.toLowerCase();
    setText(newText);
    props.showAlert("Text converted to Lowercase", "success")
  }
  const handleClear = () => {
    let newText = "";
    setText(newText);
  }

  return (
    <>
    <div>
    <div className="mb-3 my-3" style={{color: (props.mode==='light'?'black':'white')}}>
    <label  htmlFor="mybox" className="form-label">{props.heading}</label>
    <textarea className="form-control border-2 border-black" style={{backgroundColor: (props.mode==='dark'?'grey':'white'), color: (props.mode==='light'?'black':'white')}} value={text} onChange={(e) => setText(e.target.value)} id="mybox" rows="8"></textarea>
    </div>
    <button className="btn btn-primary mx-2 my-2" onClick={handleClick}>Convert to Uppercase</button>
    <button className="btn btn-primary mx-2 my-2" onClick={handleLowerClick}>Convert to Lowercase</button>
    <button className="btn btn-primary mx-2 my-2" onClick={handleClear}>Clear</button>
    </div>
    <div className="container my-3" style={{color: (props.mode==='light'?'black':'white')}}>
      <h1>Your Text Summary</h1>
      <p>{text.split(" ").filter((element)=> {return element.length!==0}).length} words and {text.length} characters</p>
      <p>{0.008 * text.split(" ").filter((element)=> {return element.length!==0}).length} Minutes read</p>
      <h2>Preview</h2>
      <p>{text.length>0?text:"Nothing to preview"}</p>
    </div>
    </>
  )
}
