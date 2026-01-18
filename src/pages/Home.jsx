import Video from '../components/home/Video'
import HomeHeading from '../components/home/HomeHeading'
import HomeBottom from '../components/home/HomeBottom'

const Home = () => {
  return (
    <div>
        <div className='h-screen w-screen fixed'>
            <Video/>
        </div>

        <div className='h-screen w-screen overflow-hidden relative flex flex-col justify-between '>
            <HomeHeading/>
            <HomeBottom/>
        </div>
    </div>
  )
}

export default Home