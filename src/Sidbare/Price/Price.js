import React from 'react'
import "./Price.css"
import Input from "../../commonent/Input"

function Price({ handleChange }) {

    return (
        <div className='Price' >
            <h2 className='sidebar-title'>Price </h2>
            <div>
                <label className='sidebar-label-container'>
                    {/* <label className='sidebar-label-containt'> */}
                    <input onChange={handleChange} value="" type='radio' name='test2' />
                    <span className='checkmark'></span>All
                </label>

                <Input
                    handleChange={handleChange}
                    value={50}
                    title="$0-50"
                    name="test2"
                />
                <Input
                    handleChange={handleChange}
                    value={100}
                    title="$50-100"
                    name="test2"
                />
                <Input
                    handleChange={handleChange}
                    value={150}
                    title="$100-150"
                    name="test2"
                />
                <Input
                    handleChange={handleChange}
                    value={200}
                    title="over $150"
                    name="test2"
                />
            </div>
        </div>
    )
}

export default Price