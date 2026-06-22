import React from 'react'

function input({ handleChange, value, title, name, color }) {
    return (
        <label className='sidebar-label-containt'>
            <input onChange={handleChange} value={value} type='radio' name={name} />
            <span className='checkmark' style={{ backgroundColor: color }}></span>{title}
        </label>
    )
}

export default input