import React from 'react';
import Header from '../components/Header';
import SpecialityMenu from '../components/SpecialityMenu'
import TopDocters from '../components/TopDocters'
import Banner from '../components/Banner';
const Home = () => {
  return (
    <div >
   <Header/>
   <SpecialityMenu />
  
   <Banner />
   <TopDocters />
    </div>
  )
}

export default Home
