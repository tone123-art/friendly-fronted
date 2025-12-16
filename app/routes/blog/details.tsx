import ReactMarkdown from 'react-markdown';
import type { Route } from './+types/details';
import type { PostMeta } from '~/types';
import { Link } from 'react-router';

export async function loader({request, params}:Route.LoaderArgs){

    const {slug}  = params;

    const url = new URL('../data/posts-meta.json', request.url);
    const res = await fetch(url.href);

    if(!res.ok) throw new Error('Failed to fetch data.');

    const index = await res.json();

    const postMeta = index.find((post : PostMeta)=>    post.slug === slug);

    if(!postMeta) throw new Response('Not Found', {status:404});

    const markdown = await import(`../../posts/${slug}.md?raw`)  


    return {
        postMeta, 
        markdown:markdown.default
    };

};

type BlogDetailsPageProps = {
    loaderData : {
        postMeta:PostMeta,
        markdown:string,
    }
}


export default function BlogDetailsPage({loaderData}:BlogDetailsPageProps) {

    const {postMeta, markdown} =loaderData;


    return <div className='max-w-3xl mx-auto px-6 py-12 bg-gray-900'>
        <h1 className='text-3xl font-bold text-blue-400 mb-2'>  
         {postMeta.title}
         </h1>
         <p> {new Date(postMeta.date).toDateString()}</p>
         <div className='prose prose-invert'>
            <ReactMarkdown>{markdown}</ReactMarkdown>
         </div>
         <Link to='/blog'> Back to Blog </Link>
         </div>
};