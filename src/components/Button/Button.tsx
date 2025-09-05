import s from "./Button.module.scss";

type Props = {
    title: string;
}

export const Button = ({title}: Props) => {
    return <button className={s.cartButton}>{title}</button>
}