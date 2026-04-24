import React, { useState } from 'react';
import './Add.css'
import { assets } from '../../assets/assets'

const Add = () => {

  const [image,setImage] = useState(false);
  const [data,setData] = useState({
    name: "",
    description: "",
    price: "",
    category: "Tea"
  })

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setData(data=>({ ...data, [name]: value }))
  }

  const onSubmitHandler = async (event) => {

  }

  return (
    <div className='add'>
        <form className='flex-col'>
            <div className="add-img-upload flex-col">
                <p>Upload Image</p>
                <label htmlFor="image">
                    <img src={image?URL.createObjectURL(image):assets.upload_area} alt="" />
                </label>
                <input onChange={(e)=>setImage(e.target.files[0])} type="file" id="image" hidden required /> 
                </div> 
                <div className="add-product-name flex-col">
                    <p>product name</p>
                    <input onChange={onChangeHandler} value={data.name} type="text" name='name' placeholder='Type here' />

                </div>
                <div className="add-product-description flex-col">
                  <p>product description</p>
                  <textarea onChange={onChangeHandler} value={data.description} name="description" rows="6" placeholder='write content here' required ></textarea>

                </div>
                <div className="add-category-price">
                  <div className="add-category flex-col">
                    <p>product category</p>
                    <select onChange={onChangeHandler} name="category">
                      <option value="Tea">Tea</option>
                      <option value="Rolls">Rolls</option>
                      <option value="Deserts">Deserts</option>
                      <option value="Sandwich">Sandwich</option>
                      <option value="Cake">Cake</option>
                      <option value="Thali">Thali</option>
                      <option value="Breakfast">Breakfast</option>
                      <option value="Noodles">Noodles</option>
                      
                    </select>
                  </div>
                  <div className="add-price flex-col">
                    <p>product price</p>
                    <input onChange={onChangeHandler} value={data.price} type="number" name='price' placeholder='type here' required />
                  </div>

                </div>
                <button type='submit' className='add-btn'>ADD</button>
        </form>
      
    </div>
  )
}

export default Add
