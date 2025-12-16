import FeaturedProjects from "~/components/FeaturedProjects";
import type { Route } from "./+types/index";
import type { Project, StrapiProject, StrapiResponse} from "~/types";



export function meta({}: Route.MetaArgs) {
  return [
    { title: "Friendly App | Welcome" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export async function loader({request}: Route.LoaderArgs):Promise<{projects:Project[]}>{
 
 
    const res = await fetch(`${import.meta.env.VITE_API_URL}/projects?populate=image`);

 if (!res.ok) {
            console.error('Fetch failed:', res.status, res.statusText);
            throw new Error(`Failed to fetch projects: ${res.status} ${res.statusText}`);
        }


    const json : StrapiResponse<StrapiProject> = await res.json();

    const projects = json.data.map((item )=>({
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


export default function Home({loaderData}:Route.ComponentProps) {
  const {projects} =loaderData;
  return ( < >
   <FeaturedProjects projects={projects} count={2}/>
  </>
  );
}
