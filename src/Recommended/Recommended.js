import React from 'react'
import "../Recommended/Recommended.css"
import Buttons from '../commonent/Buttons'

const Recommended = ({ handleClick }) => {
    return (
        <section className='rr'>

            <div className='recommended-btns'>
                <h1>Recommended</h1>
                {/* <button className='btns' onClick={handleClick}>
                    All Products
                </button> */}
                <Buttons onClickHandler={handleClick} value="" title="All Product" />

                <Buttons onClickHandler={handleClick} value="Nike" title="Nike" />
                <Buttons onClickHandler={handleClick} value="Adidas" title="Adidas" />
                <Buttons onClickHandler={handleClick} value="Puma" title="Puma" />
                <Buttons onClickHandler={handleClick} value="Vans" title="Vans" />

            </div>
        </section>
    )
}

export default Recommended