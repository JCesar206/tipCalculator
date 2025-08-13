import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

export default function Footer() {
  return(
    <footer className='fixed bottom-0 w-full bg-gray-900 text-white py-4 shadow-md'>
      <div className='flex justify-center gap-6'>
        <a href='https://github.com/JCesar206' target='_blank' rel='noopener noreferrer'>
          <FaGithub className='text-2xl hover:text-lime-400' size={20}/>
        </a>
        <a href='https://www.linkedin.com/in/jcesar206' target='_blank' rel='noopener noreferrer'>
          <FaLinkedin className='text-2xl hover:text-purple-400' size={20}/>
        </a>
				<a href='mailto:jcesar206@hotmail.com'>
					<FaEnvelope className='text-2xl hover:text-blue-400' size={20}/>
				</a>
      </div>
      <p className='text-white text-center text-sm'>&copy; {new Date().getFullYear()} Tip Calculator V 1.0 JulyDevops. Todos los derechos reservados.</p>
    </footer>
  );
}