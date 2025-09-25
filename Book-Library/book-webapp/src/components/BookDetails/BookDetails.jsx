import React, {useState, useEffect} from 'react'
import {useParams} from 'react-router-dom';
import Loader from '../../components/Loader/Loader';
import coverImg from '../../Images/cover_not_found.jpg';
import './BookDetails.css';
import {FaArrowLeft} from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
const URL = "https://openlibrary.org/works/";

const BookDetails = () => {
  const {id} = useParams();
  const [loading, setLoading] = useState(false);
  const [book, setBook] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    async function get_Book_Details() {
      try {
        const response = await fetch(`${URL}${id}.json`);
        const data = await response.json();
        console.log(data);

        if(data) {
          const {description, title, covers, subject_places, subject_times, subjects} = data;
          const New_Book = {
            description: description ? description.value : "No description found",
            title: title,
            cover_img: covers ? `https://covers.openlibrary.org/b/id/${covers[0]}-L.jpg` : coverImg,
            subject_places: subject_places ? subject_places.join(", ") : "No subject places found",
            subject_times : subject_times ? subject_times.join(", ") : "No subject times found",
            subjects: subjects ? subjects.join(", ") : "No subjects found"
          };
          setBook(New_Book);
        }
        else {
          setBook(null);
        }
        setLoading(false);

      }
      catch(error) {
        console.log(error);
        setLoading(false);
      }
    }
    get_Book_Details();
  }, [id]);

  if(loading) {
    return <Loader />;
  }

  return (
    <section className='book-details'>
      <div className='container'>
        <button type='button' className='flex flex-c back-btn' onClick={() => navigate("/book")}>  
          <FaArrowLeft size={20} />
          <span className='fs-18 fw-7 bg-blue'> Go Back </span>
        </button>

        <div className='book-details-content grid'>
          <div className='book-details-img'>
            <img src={book?.cover_img} alt="Cover Image" />
          </div> 

          {/* BOOK DETAILS - INFORMATION */}
          <div className='book-details-info'>
            <div className='book-details-item title'>
              <span className='fw-6 fs-24'> {book?.title} </span>               
            </div>

            <div className='book-details-item desciption'>
              <span> {book?.description} </span>               
            </div>

            <div className='book-details-item'>
              <span className='fw-6'> Subject Places: </span>
              <span className='text-italic'> {book?.subject_places} </span>               
            </div>

            <div className='book-details-item'>
              <span className='fw-6'> Subject Times: </span>
              <span className='text-italic'> {book?.subject_times} </span>               
            </div>

            <div className='book-details-item'>
              <span className='fw-6'> Subjects: </span>
              <span className='text-italic'> {book?.subjects} </span>               
            </div>
          </div>
          
        </div>
      </div>
    </section>
  )
}

export default BookDetails;