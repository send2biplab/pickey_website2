
import {React, useState } from 'react';

import incre_dcre_btn_classes from "./IncrementDecrement.module.scss"

function ButtonIncrement(props) {
  
   return (
     <button className={incre_dcre_btn_classes.increment_decrement_btn} onClick={props.onClickFunc}>
     +
     </button>
   )
}

function ButtonDecrement(props) {
  
  return (
    <button className={incre_dcre_btn_classes.increment_decrement_btn} onClick={props.onClickFunc}>
    -
    </button>
  )
}

function Display(props) {
  return (
    <label style={{ marginLeft: '.5rem'}} >{props.message}</label>
  )
}


export default function IncrementDecrement() {
  const [counter, setCounter] = useState(1);
  const incrementCounter = () => setCounter(counter + 1);
  let decrementCounter = () => setCounter(counter - 1);

  if(counter<=0) {
    decrementCounter = () => setCounter(1);
  }

  return (
    <div> 
      <ButtonIncrement onClickFunc={incrementCounter}/>
      <Display message={counter}/> 
      <ButtonDecrement onClickFunc={decrementCounter}/>
    </div>
  );
}

