import { useState, useEffect } from "react"
import { Container, PostCard } from "../components";
import appwriteService from "../appwrite/config";




function Home() {
    const [posts, setPosts] = useState([])

    useEffect(() => {
        appwriteService.getPosts().then((posts) => {
            if (posts) {
                setPosts(posts.documents)
            }
        })
    }, [])

    if (posts.length === 0) {
        return (
            <div className="w-full py-20 text-center animate-fade-in">
                <Container>
                    <div className="max-w-md mx-auto p-8 rounded-3xl bg-slate-900/40 border border-slate-850/80 backdrop-blur-sm shadow-xl">
                        <div className="text-5xl mb-4 text-slate-500">✍️</div>
                        <h1 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-450 mb-2">
                            No Posts Yet
                        </h1>
                        <p className="text-slate-400 text-sm">
                            Be the first to share your story. Log in and click "Add Post" to write your first post!
                        </p>
                    </div>
                </Container>
            </div>
        )
    }

    return (
        <div className="w-full py-12 animate-fade-in">
            <Container>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {posts.map((post) => (
                        <div key={post.$id}>
                            <PostCard {...post} />
                        </div>
                    ))}
                </div>
            </Container>
        </div>
    )
}

export default Home