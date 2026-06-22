import React from 'react'
import "./Colors.css"
import Input from "../../commonent/Input";

const Colors = ({ handleChange }) => {

    return (
        <div className='Colors' >
            <h2 className='color-title'>Colors </h2>
            <div>
                <label className='sidebar-label-container'>
                    <input onChange={handleChange} value="" type='radio' name='test3' />
                    <span className='checkmark all'></span>All
                </label>
                <Input
                    handleChange={handleChange}
                    value="black"
                    title="Black"
                    name="test3"
                    color="black"

                />
                <Input
                    handleChange={handleChange}
                    value="blue"
                    title="Blue"
                    name="test3"
                    color="blue"

                />
                <Input
                    handleChange={handleChange}
                    value="red"
                    title="Red"
                    name="test3"
                    color="red"

                />
                <Input
                    handleChange={handleChange}
                    value="green"
                    title="Green"
                    name="test3"
                    color="green"

                />

                <label className='sidebar-label-container'>
                    <input onChange={handleChange} value="white" type='radio' name='test3' />
                    <span className='checkmark' style={{ background: "white" }}></span>White
                </label>

            </div>
        </div>
    )
}

export default Colors