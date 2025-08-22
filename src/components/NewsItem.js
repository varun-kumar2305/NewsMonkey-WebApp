import React from 'react'

const NewsItem = (props) => {
  let {title, description, ImageUrl, newsUrl, author, date, source} = props;
  return (
    <div className="my-3">
      <div className="card">
        <div style={{display: 'flex',justifyContent: 'flex-end',position: 'absolute', right: '0'}}>
          <span className="badge rounded-pill bg-danger">{source}</span>
        </div>
          <img src={!ImageUrl?"https://dims.apnews.com/dims4/default/1a7fb6d/2147483647/strip/true/crop/4240x2385+0+224/resize/1440x810!/quality/90/?url=https%3A%2F%2Fassets.apnews.com%2Fa9%2Fec%2F926729e14313fd5ebc330757cb3b%2F9cd59bce6c2f44c7b53727940bbf9596":ImageUrl} className="card-img-top" alt="..."/>
          <div className="card-body">
              <h5 className="card-title">{title}</h5>
              <p className="card-text">{description}</p>
              <p className="card-text"><small className="text-muted">By {author?author:"Unknown"} on {new Date(date).toGMTString()}</small></p>
              <a href={newsUrl} target="_blank" rel="noreferrer" className="btn btn-sm btn-dark">Read More</a>
          </div>
      </div>
    </div>
  )
}

export default NewsItem
