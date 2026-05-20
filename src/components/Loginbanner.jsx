
import instalogo from '../assets/instalogo.png';
import banner from '../assets/banner.webp';

const Loginbanner = () => {
    return <>
        <div className=' w-1/2 border-r  p-5'>
             <img src={instalogo} alt="instalogo" className='w-25' />
            <div className='flex flex-col justify-center items-center'>
               
                <p className='text-2xl'>See everyday moments from your<p className='text-fuchsia-500'>close friends</p></p>
                <img src={banner} alt="banner" />
            </div>
        </div>
    </>
}
export default Loginbanner