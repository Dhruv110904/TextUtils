import React from 'react'

export default function About(props) {

  return (
    <div className="container">
      <div className="accordion" id="accordionExample">
  <div className="accordion-item" style={{backgroundColor: (props.mode==='light'?'white':'black'), color: (props.mode==='light'?'black':'white')}}>
    <h2 className="accordion-header">
      <button className="accordion-button" style={{backgroundColor: (props.mode==='light'?'white':'black'), color: (props.mode==='light'?'black':'white')}} type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
        Analyse your text
      </button>
    </h2>
    <div id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#accordionExample">
      <div className="accordion-body">
        <strong>It helps to analyse your text</strong>
      </div>
    </div>
  </div>
  <div className="accordion-item" style={{backgroundColor: (props.mode==='light'?'white':'black'), color: (props.mode==='light'?'black':'white')}}>
    <h2 className="accordion-header">
      <button className="accordion-button collapsed" style={{backgroundColor: (props.mode==='light'?'white':'black'), color: (props.mode==='light'?'black':'white')}} type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
        Free to use
      </button>
    </h2>
    <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
      <div className="accordion-body">
        <strong>This website is free to use</strong>
      </div>
    </div>
  </div>
  <div className="accordion-item" style={{backgroundColor: (props.mode==='light'?'white':'black'), color: (props.mode==='light'?'black':'white')}}>
    <h2 className="accordion-header">
      <button className="accordion-button collapsed" style={{backgroundColor: (props.mode==='light'?'white':'black'), color: (props.mode==='light'?'black':'white')}} type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
        Browser Compatible
      </button>
    </h2>
    <div id="collapseThree" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
      <div className="accordion-body">
        <strong>Compatible with browser</strong>
      </div>
    </div>
  </div>
</div>
    </div>
  )
}
