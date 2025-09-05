import s from './CardItem.module.scss';
import tire from './../../assets/tire.png';
import guard from './../../assets/guard.svg';
import gift from './../../assets/gift.svg';
import like from './../../assets/like.svg';
import percent from './../../assets/percent.svg';
import shield from './../../assets/shield.svg';
import ship from './../../assets/ship.svg';
import winter from './../../assets/winter.svg';
import dirt from './../../assets/dirt.svg';
import heart from '../../assets/heart.svg';
import star from './../../assets/star.svg';
import {useState} from "react";
import {NumberInput} from "../NumberInput/NumberInput.tsx";
import {Button} from "../Button/Button.tsx";

const certificateImages = [guard, shield, percent, gift, like];
const tireTypes = [{img: winter, title: 'Зимняя'}, {img: ship, title: 'Шипованная'}, {img: dirt, title: 'Грязевая'}];

export const CardItem = () => {
    const [quantity, setQuantity] = useState(4);

    return (
        <div className={s.card}>
            <div className={s.photoBlock}>
                <div className={s.certificates}>
                    <ul className={s.imageList}>
                        {certificateImages.map((img, i) => (
                            <li key={i} className={s.certificateImage}>
                                <img src={img} alt="сертификат" className={s.certificateImg}/>
                            </li>
                        ))}
                    </ul>
                </div>
                <img src={tire} alt="шина" className={s.tireImage}/>
            </div>
            <div className={s.infoBlock}>
                <h2 className={s.title}>205/55R16 PIRELLI CINTURATO P7 91VPIRELLI CINTURATO P7 91V</h2>
                <div className={s.gradeBlock}>
                    {Array.from({ length: 5 }).map((_, i) => (
                        <img key={i} src={star} alt="звезда рейтинга" className={s.star}/>
                    ))}
                    <span className={s.reviews}>10 отзывов</span>
                </div>
                <ul className={s.typeBlock}>
                    {tireTypes.map((type, i) => (
                        <li key={i} className={s.typeItem}>
                            <img src={type.img} alt={type.title} className={s.typeImage}/>
                            <span className={s.typeTitle}>{type.title}</span>
                        </li>
                    ))}
                </ul>
                <div className={s.priceBlock}>
                    <p className={s.oldPrice}>6 750 ₽</p>
                    <p className={s.currPrice}>6 750 ₽</p>
                </div>
                <div className={s.cartBlock}>
                    <NumberInput
                        value={quantity}
                        onChange={setQuantity}
                        min={1}
                        max={10}
                    />
                    <Button title={'В корзину'}/>
                    <button className={s.heartButton}>
                        <img src={heart} alt="добавить в избранное" className={s.heartIcon} />
                    </button>
                </div>
                <button className={s.quickBuyButton}>Купить в 1 клик</button>
            </div>
        </div>
    );
};