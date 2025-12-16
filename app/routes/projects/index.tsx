import ProjectCard from "~/components/ProjectCard";
import MainLayout from "../layouts/main";
import type { Route } from "./+types";
import type { Project, StrapiProject, StrapiResponse } from "~/types";
import { useState, useEffect } from "react";
import Pagination from "~/components/Pagination";
import {AnimatePresence, motion} from 'framer-motion' 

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



export async function loader({request}:Route.LoaderArgs):Promise<{projects:Project[]}   > {

const res = await fetch(`${import.meta.env.VITE_API_URL}/projects?populate=image`);

    if (!res.ok) {
            console.error('Fetch failed:', res.status, res.statusText);
            throw new Error(`Failed to fetch projects: ${res.status} ${res.statusText}`);
        }

    const json : StrapiResponse<StrapiProjectDetails> = await res.json();

    const projects = json.data.map((item)=>({
        id : item.id,
        documentId : item.documentId,
        title : item.title,
        description : item.description,
        image : item.image?.[0]?.url ? `${item.image?.[0]?.url}` : 'images/no-image.png',
        url : item.url,
        date : item.date,
        category : item.category, 
        featured : item.featured


    }));

    return {projects};


}

export default function ProjectsPage({loaderData}:Route.ComponentProps) {


    const[selectedCategory, setSelectedCategory] = useState('All')

    const {projects} =loaderData;

    const [currentPage, setCurrentPage] = useState(1);
    const projectsPerPage =4;

     // Get unique Categories
    const categories = ['All', ... new Set(projects.map((project)=>project.category))]

    // Filter 

    const filteredProjects = selectedCategory === 'All' ? projects : projects.filter((project)=>project.category === selectedCategory)


    const totalPages = Math.ceil(filteredProjects.length / projectsPerPage)

    const indexOfLast = currentPage * projectsPerPage;
    const indexOfFirst = indexOfLast -projectsPerPage;
    const currentProjects = filteredProjects.slice(indexOfFirst, indexOfLast);


   
   useEffect(() => {
  setCurrentPage(1);   // reset page ONLY when category changes
}, [selectedCategory]);

  


    return ( <>
       
            <MainLayout />

           
       
        <h2 className="text-3xl text-blue-400 font-bold mb-4"> Projects </h2>
        <div className="flex flex-wrap gap-2 mb-4"> {
            categories.map((category)=>(
                <button 
                key={category} 
                onClick={()=>setSelectedCategory(category)                      }
                className={`px-3 py-1 rounded text-sm ${selectedCategory=== category ? 'bg-blue-600 text-white' :  'bg-gray-700 text-gray-200'}`}
                > {category}</button>
            ))
            }
            </div>

            <AnimatePresence mode='wait'>
       <motion.div 
       layout className="grid gap-6 sm:grid-cols-2"> 
        {currentProjects.map((project)=>(
            <motion.div key={project.id} layout>
  <ProjectCard key={project.id} project={project} />
            </motion.div>
          
          
                
        ))}
    </motion.div>
            </AnimatePresence>
 
   
            <Pagination totalPages={totalPages} currentPage={currentPage} onPageChange={setCurrentPage} />
      </>
    );
};


