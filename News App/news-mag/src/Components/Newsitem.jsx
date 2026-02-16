import React from 'react'
import Breaking_News from '../assets/breaking-news-jpg.jpg'
const Newsitem = ({title,description,src,url}) => {
  return (
    <div className="card bg-dark text-light mb-3 d-inline-block my-3 mx-3 px-2 py-2" style={{ maxWidth: "24rem" }}>
  <img src={src? src : Breaking_News} className="card-img-top" alt="..." style={{height:"200px",width:"360px"}}/>
  <div className="card-body">
    <h5 className="card-title">{title  ? title.slice(0, 50) : "Breaking news"}</h5>
 <p className="card-text">{description ? description.slice(0, 90)+"....": "Updates: What is going on today, Check out here."}</p>
    <a href={url} className="btn btn-primary">Read More</a>
  </div>
</div>
  )
}

export default Newsitem