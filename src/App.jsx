import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Tiger from './tiger';


function App() {
  // const [count, setCount] = useState(0)
  // const actors=['srk','salman','amir','boss','amitabh'];
  
  // const singers=[
  //   { id:1,name:'sing',age:40,add:'india'},
  //   { id:2,name:'eds',age:39,add:'england'},
  //   { id:3,name:'lipa',age:38,add:'usa'}
  // ]
  //  const books=[
  //   { id:1,name:'math',price:490},
  //   { id:2,name:'chem',price:590},
  //   { id:3,name:'phy',price:390},
  //   { id:4,name:'eng',price:390},
  // ]
  return (
    <>
      {/* <h1>Vite + React</h1>
      <Person name="Rahim" des="j-eng" age="23" Num="387478"></Person>
      <Person name="Hasib" des="s-eng" age="24" Num="387476"></Person>
      <Person name="Roky" des="HR" age="25" Num="387472"></Person>
      <Student name="hasan" cls="9th" roll="23"></Student>
      <Student name="rahan" cls="9th" roll="22"></Student>
      <Student name="robin" cls="9th" roll="25"></Student>
      <Student name="lobin" cls="9th"></Student>
      <Food task="ready for eating" isDone="true"></Food>
      <Food task="not ready for eating" isDone="false"></Food>
      <div className='person'>
         <Library books={books}></Library>
      {
        actors.map(actor=><Actor actor={actor}></Actor>)
      }
      </div>
      {
        singers.map(singer=><Singer key={singer.id} singer={singer}></Singer>)
      } */}
      {/* <Count></Count> */}
      <Tiger></Tiger>
    </>
  )
}
// function Person(props){
//   return(
//     <>
//     <div className='person'>
//     <p className='person-bold'>Name: {props.name}</p>
//     <ul>
//       <li>Des: {props.des}</li>
//       <li>Age: {props.age}</li>
//       <li>Num: {props.Num}</li>
//     </ul>
//     </div>
//     </>
//   )
// }
// function Student({name,cls,roll=0}){
//   return(
//     <>
//     <div className='person'>
//     <p>name :{name}</p>
//     <p>class :{cls}</p>
//     <p>roll :{roll}</p>
//     </div>
//     </>
//   )
// }
export default App
