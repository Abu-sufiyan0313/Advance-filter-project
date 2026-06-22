import React, { useState } from 'react'

import Navigation from './Navigation/Nav'
import Products from './Products/Products'
import Recommended from './Recommended/Recommended'
import Sidebar from './Sidbare/Sidebar'
import products from "./db/data"
// import Categary from './Sidbare/Categary/Categary'
import Card from "./commonent/card"

function App() {
  const [selectCategory, setSelectCategory] = useState(null);

  const [query, setQuery] = useState("");

  //----------input Select--------
  const handleInputChange = (event) => {
    setQuery(event.target.value);
  }
  const filteredItems = products.filter((product) =>
    product.title.toLowerCase().indexOf(query.toLowerCase()) !== -1
  );
  //----------Button Select--------
  const handleClick = (event) => {
    setSelectCategory(event.target.value);
  }

  //----------radio Select--------

  const handleChange = (event) => {
    setSelectCategory(event.target.value);
  }


  function filterData(products, selected, query) {

    let filtedProducts = products;

    // Filtering input items 

    if (query) {
      filtedProducts = filteredItems
    }

    //--------selected Filter---------
    if (selected) {
      filtedProducts = filteredItems.filter(({ category, color, title, newPrice, company }) =>
        category === selected || color === selected || title === selected || newPrice === selected || company === selected
      );
    }

    return filtedProducts.map(({ img, title, star, reviews, prevPrice, newPrice }) => (
      <Card
        img={img}
        title={title}
        star={star}
        reviews={reviews}
        prevPrice={prevPrice}
        newPrice={newPrice}
        key={Math.random()}


      />
    ))
  }
  const result = filterData(products, selectCategory, query);
  return (
    <div>
      <Sidebar handleChange={handleChange} />
      <Navigation query={query} handleInputChange={handleInputChange} />
      <Recommended handleClick={handleClick} />
      <Products result={result} />

    </div>
  )
}

export default App