import Image from "next/image";

const Logo = () => {
    return <Image 
                src={'/assets/icons/logos.svg'} 
                width={136}
                height={38}
                alt="logo site"
                className="mb-10"
            />;
};

export default Logo