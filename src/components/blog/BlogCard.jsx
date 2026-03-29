import React from "react"

const blogPosts = [
  {
    id: 1,
    title: "Top 10 Investment Hotspots in Nairobi 2024",
    category: "Investment",
    author: "James M. Kamau",
    date: "March 15, 2024",
    image: "../images/blog/nairobi-investment.jpg",
    excerpt: "Discover the most promising neighborhoods in Nairobi for real estate investment, from Westlands to Runda and beyond. Our expert analysis reveals where the best returns await.",
    readTime: "5 min read"
  },
  {
    id: 2,
    title: "Understanding Kenya's New Land Laws: What Buyers Need to Know",
    category: "Legal",
    author: "Grace A. Ochieng",
    date: "March 10, 2024",
    image: "../images/blog/land-laws.jpg",
    excerpt: "Recent changes to Kenya's land ownership laws affect both local and foreign investors. Learn about the new requirements and how they impact your property purchases.",
    readTime: "7 min read"
  },
  {
    id: 3,
    title: "Mombasa Beachfront Properties: Luxury Living by the Indian Ocean",
    category: "Lifestyle",
    author: "Ann W. Kinyua",
    date: "March 5, 2024",
    excerpt: "Explore the exclusive beachfront developments transforming Mombasa's coastline. From Diani to Nyali, discover prime properties offering stunning ocean views.",
    readTime: "6 min read"
  },
  {
    id: 4,
    title: "The Rise of Smart Homes in Kenyan Real Estate",
    category: "Technology",
    author: "Michael P. Njoroge",
    date: "February 28, 2024",
    image: "../images/blog/smart-homes.jpg",
    excerpt: "Smart home technology is revolutionizing Kenya's property market. Learn about the latest trends in home automation and how they're adding value to properties.",
    readTime: "4 min read"
  },
  {
    id: 5,
    title: "Financing Your Dream Home: Mortgage Options in Kenya",
    category: "Finance",
    author: "David K. Mutua",
    date: "February 20, 2024",
    image: "../images/blog/mortgage.jpg",
    excerpt: "A comprehensive guide to mortgage financing in Kenya. Compare rates from leading banks and understand the requirements for securing your home loan.",
    readTime: "8 min read"
  },
  {
    id: 6,
    title: "Green Building: Sustainable Architecture in Kenya",
    category: "Sustainability",
    author: "James M. Kamau",
    date: "February 15, 2024",
    image: "../images/blog/green-building.jpg",
    excerpt: "Eco-friendly construction is gaining momentum in Kenya. Discover how sustainable building practices are shaping the future of Kenyan real estate.",
    readTime: "5 min read"
  }
]

const BlogCard = () => {
  return (
    <>
      <div className='content grid3 mtop'>
        {blogPosts.map((post) => (
          <div className='box shadow' key={post.id}>
            <div className='img'>
              <img src={post.image} alt={post.title} />
            </div>
            <div className='text'>
              <div className='category flex'>
                <span style={{ 
                  background: "#25b5791a", 
                  color: "#25b579" 
                }}>
                  {post.category}
                </span>
                <span className='read-time'>{post.readTime}</span>
              </div>
              <h4>{post.title}</h4>
              <p>{post.excerpt}</p>
              <div className='author-info flex'>
                <div className='author-details'>
                  <span className='author'>{post.author}</span>
                  <span className='date'>{post.date}</span>
                </div>
                <button className='btn2'>Read More</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export default BlogCard
