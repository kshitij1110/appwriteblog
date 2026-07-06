import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import appwriteService from "../appwrite/config.js";
import { Button, Container } from "../components";
import parse from "html-react-parser";
import { useSelector } from "react-redux";

export default function Post() {
    const [post, setPost] = useState(null);
    const { slug } = useParams();
    const navigate = useNavigate();

    const userData = useSelector((state) => state.auth.userData);

    const isAuthor = post && userData ? post.userId === userData.$id : false;

    useEffect(() => {
        if (slug) {
            appwriteService.getPost(slug).then((post) => {
                if (post) setPost(post);
                else navigate("/");
            });
        } else navigate("/");
    }, [slug, navigate]);

    const deletePost = () => {
        appwriteService.deletePost(post.$id).then((status) => {
            if (status) {
                appwriteService.deleteFile(post.featuredImage);
                navigate("/");
            }
        });
    };

    return post ? (
        <div className="py-12 animate-fade-in">
            <Container>
                <div className="max-w-4xl mx-auto bg-slate-900/40 border border-slate-800/80 rounded-3xl p-6 md:p-8 backdrop-blur-sm shadow-2xl">
                    <div className="w-full relative rounded-2xl overflow-hidden mb-8 border border-slate-850 aspect-[16/9] bg-slate-950 flex items-center justify-center">
                        <img
                            src={appwriteService.getFileView(post.featuredImage)}
                            alt={post.title}
                            className="w-full h-full object-cover"
                        />

                        {isAuthor && (
                            <div className="absolute right-4 top-4 flex gap-2">
                                <Link to={`/edit-post/${post.$id}`}>
                                    <Button bgColor="bg-violet-600 hover:bg-violet-500" className="shadow-lg backdrop-blur-md transition-all duration-300">
                                        Edit
                                    </Button>
                                </Link>
                                <Button bgColor="bg-red-600 hover:bg-red-500" className="shadow-lg backdrop-blur-md transition-all duration-300" onClick={deletePost}>
                                    Delete
                                </Button>
                            </div>
                        )}
                    </div>
                    <div className="w-full mb-6">
                        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-100 tracking-tight leading-tight">
                            {post.title}
                        </h1>
                    </div>
                    <div className="prose prose-invert max-w-none text-slate-300 leading-relaxed text-base md:text-lg">
                        {parse(post.content)}
                    </div>
                </div>
            </Container>
        </div>
    ) : null;
}