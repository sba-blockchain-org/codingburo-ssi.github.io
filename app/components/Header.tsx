import Image from "next/image";
import Link from "next/link";

function Header() {
  return (
    <header className='row-start-1 flex flex-col gap-5 items-center justify-center w-full'>
      <h1 className='text-4xl font-bold'>Digital Identity</h1>
      <div className='flex flex-row gap-10 links p-3 justify-evenly w-full'>
        <Link href='/issuer'>
          <div className='flex flex-row gap-2 rounded-2xl'>
            <Image src='globe.svg' width='16' height='16' alt='globe'></Image>
            <h3>Issuers</h3>
          </div>
        </Link>
        <Link href='/holder'>
          <div className='flex flex-row gap-2'>
            <Image src='window.svg' width='16' height='16' alt='globe'></Image>
            <h3>Holders</h3>
          </div>
        </Link>
        <Link href='/cred'>
          <div className='flex flex-row gap-2'>
            <Image src='file.svg' width='16' height='16' alt='globe'></Image>
            <h3>Verifiable Credentials</h3>
          </div>
        </Link>
      </div>
    </header>
  );
}

export default Header