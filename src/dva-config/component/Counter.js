import React, { useState } from "react";
import {connect} from '../../dva'

function Counter(props) {
  const [count, setcount] = useState(props.number)
  const [state, setstate] = useState(null)
  if(state != props.number){
    setstate(props.number);
  }
  return (
    <div>
      <button onClick={props.onAsyncDincress}>异步减</button>
      <button onClick={props.onDincress}>减</button>
      {props.number}--------{state}
      <button onClick={props.onIncress}>加</button>
      <button onClick={props.onAsyncIncress}>异步加</button>
      <div>
        <input value={count} onChange={(e)=>{
          setcount(+e.target.value)
        }} />
        <button onClick={props.onAdd.bind(null,count)}>添加</button>
      </div>
    </div>
  );
}

let mapStateToProps = (state) => {
  return {
    number: state.counter,
  };
};

let mapDispatchToProps = (dispatch) => {
  return {
    onDincress: function () {
      dispatch({
        type: "counter/dincress",
      });
    },
    onIncress: function () {
      dispatch({
        type: "counter/incress",
      });
    },
    onAsyncIncress:function(){
        dispatch({
        type: "counter/asyncIncress",
      });
    },
    onAsyncDincress:function(){
       dispatch({
        type: "counter/asyncDincress",
      });
    },
    onAdd:function(n){
      dispatch({
        type: "counter/add",
        payload:n
      });
    }
  };
};
export default connect(mapStateToProps, mapDispatchToProps)(Counter);
