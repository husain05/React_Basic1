import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import Item from './components/Item'
import ItemDate from './components/ItemDate'

import Card  from './components/Card'


function App() {
//  const name1="Surf Excel"

//suppose API se response aise aya or is data ko send kr rhe hain dynamically and props se receive krke show kra rhe UI pe
const response=[
  {
    ItemName:"Surf Excel",
    ItemDay:2,
    ItemMonth:"June",
    ItemYear:2002
  },
  {
   ItemName:"Nirma",
    ItemDay:3,
    ItemMonth:"July",
    ItemYear:2003
  },
  {
   ItemName:"Maggie",
    ItemDay:4,
    ItemMonth:"August",
    ItemYear:2004
  },
  {
   ItemName:"Saban",
    ItemDay:5,
    ItemMonth:"September",
    ItemYear:2005
  },
];

  return (
    <div> 

<Card>
      {/* hmne component reuse krlia but sb hardcoded hai so we have to do dynamically */}
      {/* How to send data dynamically through props */}
      <Item name={response[0].ItemName}>Hello Am Your First Item</Item>{/* ab jo is component ke ander likha hai yh children hai isko props.children se print krenge */}
      <ItemDate day={response[0].ItemDay}month={response[0].ItemMonth} year={response[0].ItemYear}></ItemDate> 

    <Item name={response[1].ItemName}></Item>
      <ItemDate day={response[1].ItemDay}month={response[1].ItemMonth} year={response[1].ItemYear}></ItemDate>

      <Item name={response[2].ItemName}></Item>
      <ItemDate day={response[2].ItemDay}month={response[2].ItemMonth} year={response[2].ItemYear}></ItemDate>

      <Item name={response[3].ItemName}></Item>
      <ItemDate day={response[3].ItemDay}month={response[3].ItemMonth} year={response[3].ItemYear}></ItemDate>
  <div className='App'>Hello</div>
  </Card>
  </div>
  )
}

export default App
