import {useState, useRef, useEffect} from 'react';
import {CardItem} from '../CardItem/CardItem';
import s from './CardSlider.module.scss';
import {Button} from "../Button/Button.tsx";
import arrowLeft from './../../assets/arrow-left.svg'
import arrowRight from './../../assets/arrow-right.svg'

export const CardSlider = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const sliderTrackRef = useRef<HTMLDivElement>(null);
    const cards = new Array(10).fill(0);

    const getVisibleCards = () => {
        if (typeof window === 'undefined') return 4;
        const width = window.innerWidth;
        if (width < 768) return 1;
        if (width < 1024) return 2;
        if (width < 1280) return 3;
        return 4;
    };

    const calculateMaxTranslateX = () => {
        if (!sliderTrackRef.current) return 0;

        const sliderWidth = sliderTrackRef.current.offsetWidth;
        const cardWidth = sliderTrackRef.current.children[0]?.clientWidth || 340;
        const gap = 10;
        const totalWidth = cards.length * cardWidth + (cards.length - 1) * gap;

        return Math.max(0, totalWidth - sliderWidth);
    };

    const getTranslateX = () => {
        if (!sliderTrackRef.current) return 0;

        const cardWidth = sliderTrackRef.current.children[0]?.clientWidth || 340;
        const gap = 10;

        return currentIndex * (cardWidth + gap);
    };

    const nextSlide = () => {
        const visibleCards = getVisibleCards();
        const maxIndex = Math.max(0, cards.length - visibleCards);

        if (currentIndex < maxIndex) {
            setCurrentIndex(prev => Math.min(prev + 1, maxIndex));
        }
    };

    const prevSlide = () => {
        if (currentIndex > 0) {
            setCurrentIndex(prev => Math.max(prev - 1, 0));
        }
    };

    useEffect(() => {
        const handleResize = () => {
            setCurrentIndex(0);
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const visibleCards = getVisibleCards();
    const isPrevDisabled = currentIndex === 0;
    const isNextDisabled = currentIndex >= Math.max(0, cards.length - visibleCards);

    return (
        <div className={s.sliderContainer}>
            <div className={s.header}>
                <h2 className={s.title}>ХИТЫ ПРОДАЖ</h2>
            </div>

            <div className={s.sliderWrapper}>
                <div className={s.slider}>
                    <div
                        ref={sliderTrackRef}
                        className={s.sliderTrack}
                        style={{
                            transform: `translateX(-${getTranslateX()}px)`,
                            transition: 'transform 0.3s ease'
                        }}
                    >
                        {cards.map((_, index) => <CardItem key={index}/>)}
                    </div>
                </div>
            </div>

            <div className={s.bottom}>
                <div className={s.buttonsGroup}>
                    <button
                        className={s.navButton}
                        onClick={prevSlide}
                        disabled={isPrevDisabled}
                    >
                        <img src={arrowLeft} alt="<"/>
                    </button>
                    <button
                        className={s.navButton}
                        onClick={nextSlide}
                        disabled={isNextDisabled}
                    >
                        <img src={arrowRight} alt=">"/>
                    </button>
                </div>
                <Button title={'Смотреть все'}/>
            </div>
        </div>
    )
}