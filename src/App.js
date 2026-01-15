import React from 'react'
import Counter from './dva-config/component/Counter'

export default function App(props){
    console.log(props)
    return (
        <Counter />
    )
}