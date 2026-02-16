import React, { useEffect, useState } from 'react'
import Newsitem from './Newsitem';

const Newsboard = ({category}) => {
    const [articles,setArticles] = useState([]);
    useEffect(()=>{
        let url = `https://newsapi.org/v2/top-headlines?top-headlines&category=${category}&apiKey=${import.meta.env.VITE_NEWS_API_KEY}`;
        fetch(url).then(response=>  response.json()).then(data=>setArticles(data.articles));
        console.log(url)
    },[category])
  return (
    <div>
        <h2 className='text-center'>Latest <span className='badge bg-danger'>News</span></h2>
        {articles.map((news,index)=>{
            return <Newsitem key={index} title={news.title} description={news.description} src={news.urlToImage} url={news.url}/>
        })}
    </div>
  )
}

export default Newsboard