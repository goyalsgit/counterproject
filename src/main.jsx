import React,{ StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

const reactElement= React.createElement(
  'a',
  {href : 'https://google.com',target : '_blank'},
  'click me to visit  google'
)

function Newapp(){
  const username = "mrdevansh"
  return (
    <>
     <h1>chai and react {username}</h1>
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    {reactElement} 
    <Newapp/>
  </StrictMode>,
)
