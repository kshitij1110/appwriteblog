import React from 'react'
import appwriteService from "../appwrite/config"
import { Link } from 'react-router-dom'

function PostCard({ $id, title, featuredImage }) {

    return (
        <Link to={`/post/${$id}`} className="group block">
            <div className="w-full bg-slate-900/40 hover:bg-slate-900/80 border border-slate-800/80 hover:border-violet-500/45 rounded-2xl p-4 transition-all duration-300 hover:shadow-[0_0_20px_rgba(139,92,246,0.12)] hover:-translate-y-1">
                <div className="w-full overflow-hidden rounded-xl mb-4 aspect-[16/10] bg-slate-950 flex items-center justify-center">
                    <img src={appwriteService.getFileView(featuredImage)} alt={title}
                        className="rounded-xl w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <h2 className="text-lg font-bold text-slate-100 group-hover:text-violet-400 transition-colors duration-300 line-clamp-1">
                    {title}
                </h2>
            </div>
        </Link>
    )
}


export default PostCard