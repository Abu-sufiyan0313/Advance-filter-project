import React from 'react'
import "./Sidebar.css"
import Categary from './Categary/Categary'
import Price from "./Price/Price"
import Colors from './Colors/Colors'

const Sidebar = ({ handleChange }) => {


    return (
        <div className='Sidebar'>
            <div className='logo-containt'>

                <h1>🛒</h1>
            </div>
            <div >
                <Categary handleChange={handleChange} />
                <Price handleChange={handleChange} />
                <Colors handleChange={handleChange} />
            </div>

        </div>
    )
}

export default Sidebar