import PropTypes from 'prop-types';
import { PiBookmarkSimpleThin } from "react-icons/pi";

const Blog = ({blog, handleAddToBookmark}) => {
    const {title, cover, author, author_img, reading_time, posted_date, hashtags} = blog;

    return (
        <div className='mb-6'>
            <img className='mb-6' src={cover} alt={`Cover picture of img ${title}`} />
            <div className='flex justify-between mb-4 mt-2'>
                <div className='flex gap-3 items-center mb-4'>
                    <img className='w-14 h-16 rounded-full object-cover mb-4' src={author_img}  />
                    <div  className='mb-4'>
                        <h3>{author}</h3>
                        <p>{posted_date}</p>
                    </div>
                </div>
                <div className='mb-4'>
                    <span>{reading_time} read</span>
                    <button onClick={ ()=> handleAddToBookmark(blog)} className='ml-2 text-2xl hover:text-red-500'><PiBookmarkSimpleThin /></button>
                </div>

            </div >
            <h2 className="text-2xl">{title}</h2>

            <p className='mb-4'>
                {hashtags.map(tag => <span key={tag} className='text-blue-500 mr-2'>{tag}</span>)}
            </p>
        </div>
    );
};

Blog.propTypes = {
    blog: PropTypes.object.isRequired,
    handleAddToBookmark: PropTypes.func.isRequired
};

export default Blog;