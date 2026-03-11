import Styles from './card.module.css'
import Image from 'next/image';

export default function Card( {imgSrc , venueName} : {imgSrc:string , venueName:string}) {

    return(

        <div className={Styles.card}>

            <div className={Styles.cardimg}>

                <Image src = {imgSrc}
                    alt = 'Product Picture'
                    fill = {true}
                    style={{ objectFit: "cover" }}
                    >

                </Image>

            </div>

            <div className={Styles.headtext}>{venueName}</div>   
            
  
            



        </div>


    );




}