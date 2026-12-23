import Link from "./Link";





const navLinks = [
    {
        id: 1,
        name: "Home",
        path: "/",
    },
    {
        id: 2,
        name: "About",
        path: "/about",
    },
    {
        id: 3,
        name: "Services",
        path: "/services",
    },
    {
        id: 4,
        name: "Products",
        path: "/products",
    },
    {
        id: 5,
        name: "Contact",
        path: "/contact",
    },
];



const Navbar = () => {
    return (
        <nav>

            <ul className="flex gap-10">
                {
                    navLinks.map(route => <Link key={route.id}  route = {route}></Link>)
                }

            </ul>
            {/* <ul className='flex gap-10'>
                {
                    navLinks.map(route => <li><a href={route.path}>{route.name}</a></li>)
                }
            </ul> */}


            {/* <ul className='flex gap-10'>
                <li><a href="/home">Home</a></li>
                <li><a href="/about">About</a></li>
                <li><a href="/blog">Blog</a></li>
            </ul> */}


        </nav>
    );
};

export default Navbar;