import type { Route } from "./+types"
import type { Project, StrapiProject, StrapiResponse } from "~/types"
import { FaArrowLeft } from "react-icons/fa";
import { Link , useLoaderData} from "react-router";
import type { LoaderFunctionArgs } from "react-router";


type StrapiImage = {
  url?: string;
  formats?: Partial<Record<"thumbnail" | "small" | "medium" | "large", { url: string }>>;
};


type StrapiProjectDetails = {
    id:string,
    documentId: string,
    title: string,
    description: string,
    image?: StrapiImage[];
    url: string
    date: string,
    category: string,
    featured: boolean
};


export async function loader({ params }: LoaderFunctionArgs) {

  const id = params.id;
  if (!id) throw new Response("Missing id", { status: 400 });


    

 

  const res = await fetch(`${import.meta.env.VITE_API_URL}/projects?filters[id][$eq]=${id}&populate=image`);
  const json : StrapiResponse<StrapiProjectDetails> = await res.json();
  const item = json.data[0];

 
  
  const project = {
        id : item.id,
        documentId : item.documentId,
        title : item.title,
        description : item.description,
        image: item.image?.[0]?.url ?? "",
        url : item.url,
        date : item.date,
        category : item.category, 
        featured : item.featured
    };

    return {project};
}


export default function ProjectDetailsPage() {

    const { project } = useLoaderData() as { project: Project };

    return <> 
   <Link 
    to='/projects' 
    className='flex items-center text-blue-400 hover:text-blue-500 mb-6 transition'>
        <FaArrowLeft className="mr-2 " /> Back to Projects 
   </Link> 
     <div className="grid gap-8 md:grid-cols-2 items-start">
     <div>
     <img src={project.image} alt={project.title} className="w-full rounded-lg shadow-md"/>
     </div>
     <div>
        <h1 className="text-3xl font-bold text-blue-400 mb-4">{
            project.title}
            </h1>
            <p className="text-gray-300 text-sm mb-4">
                {new Date(project.date).toLocaleDateString()} • {project.category}

            </p>
             <p className="text-gray-200 mb-6">
                {project.description}

            </p>
            <a 
            href={project.url}
            target='_blank'
            className="inline-block text-white  bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded transition">
                View Preview
            </a>

     </div>
     </div>

    
    </>

};