import { Link } from "react-router";



export default function Hero({name, text='This is a test for a test for a test for a test....'}:{name:string, text?:string}){
    return (
        <header className="text-center px-20 py-4 bg-gray-900 text-gray-300 transition-colors duration-300">
            <h2 className="text-4xl font-bold mb-4"> Hey, It is {name}. </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-6">
               {text}
            </p>
            <div className="flex justify-center gap-4">
                <Link to='/projects' className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-800 transition"> View Projects </Link>
                 <Link to='/blog' className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-800 transition"> View Blog </Link>
                 <Link to='/contacts' className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-800 transition"> View Contacts </Link>
            </div>
        </header>
    );

};