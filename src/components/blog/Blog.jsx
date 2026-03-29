import React from "react"
import Back from "../common/Back"
import BlogCard from "./BlogCard"
import "./blog.css"
import img from "../images/about.jpg"

const Blog = () => {
  return (
    <>
      <section className='blog-out mb'>
        <Back name='Blog' title='Horizon Estates Insights - Kenyan Real Estate News' cover={img} />
        <div className='container'>
          <div className='blog-intro'>
            <h2>Expert Insights on Kenyan Real Estate</h2>
            <p>Stay informed with the latest trends, market analysis, and investment opportunities from Kenya's leading real estate experts. Our blog covers everything from property investment tips to legal updates and lifestyle features.</p>
          </div>
          <div className='blog-categories'>
            <div className='category-tags'>
              <span className='tag active'>All Posts</span>
              <span className='tag'>Investment</span>
              <span className='tag'>Legal</span>
              <span className='tag'>Lifestyle</span>
              <span className='tag'>Technology</span>
              <span className='tag'>Finance</span>
              <span className='tag'>Sustainability</span>
            </div>
          </div>
          <div className='recent'>
            <BlogCard />
          </div>
        </div>
      </section>
    </>
  )
}

export default Blog
