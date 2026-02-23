import React, { useEffect, useState } from 'react'
import axios from 'axios'

function Product() {

  const [product, setProduct] = useState([])
  const [formData, setFormData] = useState({
    name: '',
    price: ''
  })
  const [editId, setEditId] = useState(null)

  const API = 'https://698b02f26c6f9ebe57bb5779.mockapi.io/Product'

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData({
      ...formData,
      [name]: value
    })
  }

  // Get Products
  const getProducts = async () => {
    try {
      const res = await axios.get(API)
      setProduct(res.data)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getProducts()
  }, [])

  // Add or Update
  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      if (editId) {
        await axios.put(`${API}/${editId}`, formData)
        alert("Product Updated Successfully")
        setEditId(null)
      } else {
        await axios.post(API, formData)
        alert("Product Added Successfully")
      }

      setFormData({ name: '', price: '' })
      getProducts()

    } catch (error) {
      console.log(error)
    }
  }

  // Delete
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API}/${id}`)
      alert("Product Deleted Successfully")
      getProducts()
    } catch (error) {
      console.log(error)
    }
  }

  // Edit
  const handleEdit = (val) => {
    setFormData({
      name: val.name,
      price: val.price
    })
    setEditId(val.id)
  }

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>

      <h2>Product CRUD Application</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Product Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          placeholder="Price"
          name="price"
          value={formData.price}
          onChange={handleChange}
          required
          style={{ marginLeft: "10px" }}
        />

        <button style={{ marginLeft: "10px" }}>
          {editId ? "Update" : "Submit"}
        </button>
      </form>

      <table border="1" style={{ margin: "auto", width: "60%" }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {product.map((val) => (
            <tr key={val.id}>
              <td>{val.name}</td>
              <td>{val.price}</td>
              <td>
                <button onClick={() => handleEdit(val)}>Edit</button>
                <button 
                  onClick={() => handleDelete(val.id)}
                  style={{ marginLeft: "10px" }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>

    </div>
  )
}

export default Product

