import React, { useEffect, useState } from 'react';
import axios from 'axios';

import styled from 'styled-components';

interface Article {
  title: string;
  description: string;
  publishedAt: string;
  url: string;
  urlToImage: string;
}

interface NewsProps {
  selectedStocks: string[];
}

const NewsSection = styled.div`
padding: 20px;
  margin-top: 20px;
  height: auto;
`;

const NewsHeader = styled.h2`
  font-size: 1.3rem;
  margin-bottom: 20px;
`;

const NewsArticleStyle = styled.div`
  display: flex;
  align-items: center;
  padding-bottom: 10px;
  margin-bottom: 20px;
  border-bottom: 1px solid #ccc;
  font-family: 'Roboto', sans-serif;
  font-weight: 400; // Bold weight;

  &:last-child {
    border-bottom: none;
  }

  a {
    text-decoration: none;
    color: black;
    flex-grow: 1;

    &:hover {
      color: blue;
    }

    h3 {
      font-size: 1rem;
      margin-bottom: 0;
      cursor: pointer;
    }
  }

  p {
    margin-bottom: 10px;
  }

  img {
    margin-left: 10px;
  }
`;

const News: React.FC<NewsProps> = ({ selectedStocks }) => {
  const [articles, setArticles] = useState<Article[]>([]);

  useEffect(() => {
    const fetchNews = async () => {
      let allArticles: Article[] = [];
      try {
        const apiKey = process.env.REACT_APP_NEWS_API_KEY;
        // Fetch news for each selected stock
        const newsPromises = selectedStocks.map(stock =>
          axios.get(`https://newsapi.org/v2/everything?q=${stock}&apiKey=${apiKey}&language=en`, {
            withCredentials: false // Do not include Third-party cookies with the request
          })
        );
        const results = await Promise.all(newsPromises);

        // Combine articles from all responses
        results.forEach(res => {
          allArticles = allArticles.concat(res.data.articles);
        });

        // Despite setting language=en, some articles may still be in Japanese. These are filtered out.
        const filteredArticles = allArticles.filter(article =>
          !/[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff\uff66-\uff9f]/.test(article.title)
        );

        // Sort articles by publishedAt in descending order to get the most recent articles first
        filteredArticles.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());

        // Set the state with the top 5 most recent articles
        setArticles(filteredArticles.slice(0, 5));
      } catch (err) {
        console.error("Error loading the news.", err);
      }
    };

    // Fetch news only if one or more stocks are selected.
    if (selectedStocks.length > 0) {
      fetchNews();
    }
  }, [selectedStocks]);

  return (
    <NewsSection>
      <NewsHeader>Stock News</NewsHeader>
      {articles.map((article, index) => (
        <NewsArticleStyle key={index}>
          <a href={article.url} target="_blank" rel="noopener noreferrer">
            <h3>{article.title}</h3>
          </a>
          {article.urlToImage && (
            <img src={article.urlToImage} alt={article.title} style={{ width: '50px', height: '50px' }} />
          )}
        </NewsArticleStyle>
      ))}
    </NewsSection>
  );
};

export default News;
