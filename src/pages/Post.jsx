import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import appwriteService from "../appwrite/config";
import { Button, Container } from "../components";
import parse from "html-react-parser";
import { useSelector } from "react-redux";

export default function Post() {
    const [post, setPost] = useState(null);
    const { slug } = useParams();
    const navigate = useNavigate();

    const userData = useSelector((state) => state.auth.userData);

    const isAuthor = post && userData
        ? post.userId === userData.$id
        : false;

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
        <div className="min-h-screen bg-slate-50 py-6 sm:py-10">
            <Container>
                <article className="mx-auto max-w-5xl bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">

                    {/* Post Header */}
                    <div className="p-4 sm:p-6 md:p-8">

                        {/* Title & Author Actions */}
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">

                            {/* Title */}
                            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 break-words">
                                {post.title}
                            </h1>

                            {/* Edit & Delete Buttons */}
                            {isAuthor && (
                                <div className="flex flex-row gap-3 sm:flex-shrink-0">
                                    <Link
                                        to={`/edit-post/${post.$id}`}
                                        className="flex-1 sm:flex-none"
                                    >
                                        <Button
                                            bgColor="bg-indigo-500"
                                            className="w-full hover:bg-indigo-700 cursor-pointer"
                                        >
                                            Edit
                                        </Button>
                                    </Link>

                                    <Button
                                        bgColor="bg-red-500"
                                        className="flex-1 sm:flex-none hover:bg-red-600 cursor-pointer "
                                        onClick={deletePost}
                                    >
                                        Delete
                                    </Button>
                                </div>
                            )}
                        </div>

                        {/* Featured Image */}
                        <div className="w-full bg-slate-100 rounded-xl overflow-hidden border border-slate-200">
                            <img
                                src={appwriteService.getFileView(post.featuredImage)}
                                alt={post.title}
                                className="w-full max-h-[550px] object-contain mx-auto"
                            />
                        </div>
                    </div>

                    {/* Post Content */}
                    <div className="px-4 sm:px-6 md:px-8 pb-8">
                        <div className="border-t border-slate-200 pt-6">
                            <div className="browser-css text-slate-700 leading-relaxed break-words">
                                {parse(post.content)}
                            </div>
                        </div>
                    </div>

                </article>
            </Container>
        </div>
    ) : null;
}