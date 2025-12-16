import PostCard from "~/components/PostCard";
import MainLayout from "../layouts/main";
import type { Route } from "./+types";
import Pagination from "~/components/Pagination";
import { useState } from "react";

import type { PostMeta } from "~/types";
import { Outlet } from "react-router";
import PostFilter from "~/components/PostFilter";


export async function loader({request}:Route.LoaderArgs):Promise<{posts:PostMeta[]}> {
    const url = new URL('../data/posts-meta.json', request.url);
    const res = await fetch(url.href);

    if(!res.ok) throw new Error('Failed to fetch data.');

    const data = await res.json();

    data.sort((a:PostMeta,b:PostMeta)=>{
        return new Date(b.date).getTime() - new Date(a.date).getTime();

    })

    return {posts:data};
    
}



export default function BlogPage({loaderData}:Route.ComponentProps) {

    const { posts } = loaderData;


    const [searchQuery, setSearchQuery] = useState('');

    const fileredPosts  = posts.filter((post)=>{
    const query = searchQuery.toLowerCase();
        return (
            post.title.toLowerCase().includes(query) ||
            post.excerpt.toLowerCase().includes(query)
        );
  });

    const [currentPage, setCurrentPage] = useState(1);
    const [postsPerPage, setPostsPerPage] = useState(2);

    const totalPages  = Math.ceil(fileredPosts.length / postsPerPage);
    const indexOfLast = currentPage * postsPerPage;
    const indexOfFirst = indexOfLast -postsPerPage;

    const currentPosts = fileredPosts.slice(indexOfFirst, indexOfLast);




  



    return ( <div className="max-w-3xl mx-auto mt-10 px-6 py-6 bg-gray-900">
          
            
               
        <h2 className="text-center mb-4 text-gray-300 text-3xl font-bold">📓 The Blog</h2>
        <PostFilter searchQuery={searchQuery} onSearchChange={(query)=>{
            setSearchQuery(query);
            setCurrentPage(1);

        }} />
        {currentPosts.map((post)=>(
            <PostCard key={post.slug} post={post} />
            
        ))}

        {totalPages>1 && 
        <Pagination 
            currentPage={currentPage} 
            totalPages={totalPages} 
            onPageChange={(page)=>setCurrentPage(page)}
        
            />}
       
    </div>
    );
};


