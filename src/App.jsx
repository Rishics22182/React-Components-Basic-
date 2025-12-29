import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Hello from './components/Hello'
import Welcome from './components/Welcome'
import Header from './components/Header'
import Footer from './components/Footer'
import Greeting from './components/Greeting'
import UserCard from './components/UserCard'
import Button from './Button'
import ParentOfCard from './components/ParentOfCard'
import Status from './components/Status'
import Message from './components/Message'
import NameItem from './components/NameItem'
import Product from './components/Product'

const App = () => {
  const names = ["Alice", "Bob", "Charlie", "Rishi", "ABC"];
  const products = [
    { name: "Happy Happy", price: 10, quantity: 1, img: '/happy happy.jpg' },
    { name: "Good Day",    price: 10, quantity: 1, img: '/good day.jpg' }
  ];
  return (
    <>
      <div className="container">
        <Header/>
        <Hello/>
        <Welcome/>
        <Greeting name = "Rishi"/>
        <UserCard username="Rishi" age="20"/>
        <UserCard username="Tanmay" age="21"/>
        <UserCard username="Sachin" age="22"/>
        <Button text="Click here for details."/>
        <ParentOfCard />
        <Status isOnline={false}/>
        <Message props = "hello"/>
        <ul><p> Names are:</p>
            {names.map((name, index) => (
            <NameItem key={index} name={name} />
            ))}
        </ul>
        <ul><p>Product are:</p>
              {products.map((prod, index) => (
                <Product key={index} name={prod.name} img={prod.img} />
              ))}
        </ul>
        <Message />
        <Footer/>
      </div>
    </>
  );
}
export default App;