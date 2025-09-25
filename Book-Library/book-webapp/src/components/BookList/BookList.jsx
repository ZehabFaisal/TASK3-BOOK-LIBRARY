import React from 'react'
import {useGlobalContext} from '../../context..js';
import Book from '../../components/BookList/Book.jsx';
import Loader from '../../components/Loader/Loader.jsx';
import Cover_Img from '../../Images/cover_not_found.jpg';
import './BookList.css';

const BookList = () => {
  const {books, loading, resultTitle} = useGlobalContext();
  const booksWithCovers = books.map((singleBook) => {
    return {
      ...singleBook,
      id: (singleBook.id).replace("/works/", ""),
      cover_img: singleBook.cover_id ? `https://covers.openlibrary.org/b/id/${singleBook.cover_id}-L.jpg` 
        : Cover_Img
    }
  });

  console.log(booksWithCovers);

  if(loading) {
    return <Loader />;
  }

  return (
    <section className='book-list'>
      <div className='container'>
        <div className='booklist-title'>
          <h2> {resultTitle} </h2>          
        </div>

        <div className='booklist-grid'>
          {
            booksWithCovers.slice(0,30).map((item, index) => {
              return (
                <Book key={index} {...item} />
              );
            })
          }

        </div>
      </div>
    </section>
  )
}

export default BookList;