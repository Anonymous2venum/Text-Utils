// hooks help krtey h hmey class base features ko functional components m use krne m
import React, { useState } from "react";
export default function TextForm(props) {
  const handleUpclick = () => {
    // console.log is not required for the code to work m bs console m dekhne k liye lgaya h
    console.log("uppercase was clicked"+Text);
    let newText = Text.toUpperCase();
    setText(newText);
    props.showalert("Converted to Uppercase", "success");

  };
  const handlelowclick = () => {
    let newText = Text.toLowerCase();
    setText(newText);
    props.showalert("Converted to lowercase", "success");
  }
  const Clearit = () => {
    let newText = ("");
    setText(newText);
    props.showalert("text cleared", "success");
  }
  const handleupchange = (event) => {
    // console.log is not required for the code to work m bs console m dekhne k liye lgaya h
    console.log("uppercase changed");
    setText(event.target.value);
  };
  
  const copytxt = () => {  
    var text = document.getElementById("mybox");
    text.select();
    navigator.clipboard.writeText(text.value);
    props.showalert("Text Copied", "success");
  };
  const handleextraspaces = () => {  
    let newText = Text.split(/[ ]+/);
    setText(newText.join(" "));
    props.showalert("Extra Spaces Removed", "success");


  };
  // useState is a hook 
  // here text is a state variable and setText is a function to update the state variable    
                          // state k ander initial vlaue dey sketey h usestate m but jb bhi state change hogi component re-render ho jayega aur user ko baar baar daikhne ko mileyga enter text here jisko user cut kr k new text enter kr skta h but yey annoying h isliye hum initial value ko empty string kr dete h  
  const [Text, setText] = useState("");
  // Text="New text"; wrong
  // SetText=("enter new txt"); correct way to change the state
  return (
    <>
    <div className="container" style={{color: props.mode ==='dark'?'white':'black'}}>
      <h1>{props.heading}</h1>
      <div className="mb-3">
        <textarea 
        // onChange event is used to handle the change in the textarea
          className="form-control" value={Text} onChange={handleupchange} style={{backgroundColor: props.mode ==='dark'?'grey':'white',color: props.mode ==='dark'?'white':'black'}}id="mybox"rows="8">
        </textarea>
      </div>

      <button className="btn btn-primary mx-1 mb-2" onClick={handleUpclick}>
        Convert to Uppercase
      </button>
      <button className="btn btn-primary mx-1 mb-2" onClick={handlelowclick}>
        Convert to Lowercase
      </button>
      <button className="btn btn-primary mx-1 mb-2" onClick={copytxt}>
        copy txt
      </button>
      <button className="btn btn-primary mx-1 mb-2" onClick={Clearit}>
        Clear Text
      </button>
      <button className="btn btn-primary mx-1 mb-2" onClick={handleextraspaces}>
        Remove Extra Spaces
      </button>
    </div>
    <div className="container" style={{color: props.mode ==='dark'?'white':'black'}} >
      <h2>Your text summary</h2>
      <p>{Text.split(" ").length}words and {Text.length}characters </p>
      <p>{0.008*Text.split(" ").length} minutes require to read </p>
      <h2>Preview</h2>
      <p>{Text.length>0?Text:"Enter text in txt box to preview"}</p>
    </div>
    </>
  );
}
