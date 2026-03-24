import React, { useEffect } from 'react'
import Post from '../components/Post'
import { usePost } from '../hooks/usePost'
import "../style/feed.scss"
import Nav from '../../shared/components/Nav'


const Feed = () => {

    const { feed, handleGetFeed, loading, handleLike, handleUnlike } = usePost()

    useEffect(() => {
        handleGetFeed()
    }, [])

    if (loading || !feed) {
        return (
            <main>
                <h1>Feed is loading...</h1>
            </main>
        )
    }

    return (
        <main>
            <div className="feed-page">
                <Nav />
                <div className="feed">
                    <div className="posts">
                        {feed.map(post => {
                            return <Post key={post._id} user={post.user} post={post} loading={loading} handleLike={handleLike} handleUnlike={handleUnlike} />
                        })}
                    </div>
                </div>
            </div>
        </main>
    )
}

export default Feed
