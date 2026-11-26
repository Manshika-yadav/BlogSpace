import React from 'react'
import appwriteService from "../appwrite/config"
import { Link } from 'react-router-dom'

function PostCard({ $id, title, featuredImage, content }) {

    return (
        <Link to={`/post/${$id}`}>
            <div className='w-full bg-gray-100 rounded-xl p-4'>

                <div className='w-full mb-4'>
                    <img 
                        src={appwriteService.getFileView(featuredImage)} 
                        alt={title}
                        className='w-full aspect-[4/3] object-cover rounded-xl'
                    />
                </div>

                <h2 className='text-xl font-bold mb-2'>
                    {title}
                </h2>

                <div 
                    className='text-sm text-gray-700 line-clamp-3'
                    dangerouslySetInnerHTML={{ __html: content }}
                />

            </div>
        </Link>
    )
}

export default PostCard