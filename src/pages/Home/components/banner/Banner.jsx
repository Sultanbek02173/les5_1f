import './banner.css';
import bannerImg from '../../../../assets/Image.jpg'

export default function Banner() {
  return (
    <section className='banner'>
        <h1>
            This headline is the gist of the Your whole Website 
        </h1>
        <img src={bannerImg} alt="" />
    </section>
  )
}
