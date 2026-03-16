import React from 'react'
import Heroslider from '../../components/heroslider/Heroslider'
import Signup from '../../components/Signup'
import Box from '../../components/Box'
import "../../index.css"
import { Link } from 'react-router-dom'


function Home({ setSignup, signup }) {
  return (
    <>

      <Heroslider />
      {signup && <Signup signup={signup} setSignup={setSignup} />}

      <div className='ff'>
         <Link to={"/p"}><Box /></Link><Link to={"/p"}><Box /></Link><Link to={"/p"}><Box /></Link><Link to={"/p"}><Box /></Link><Link to={"/p"}><Box /></Link><Link to={"/p"}><Box /></Link><Link to={"/p"}><Box /></Link><Link to={"/p"}><Box /></Link><Link to={"/p"}><Box /></Link><Link to={"/p"}><Box /></Link><Link to={"/p"}><Box /></Link><Link to={"/p"}><Box /></Link>

      </div>
    </>
  )
}

export default Home