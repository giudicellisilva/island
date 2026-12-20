import styles from "./section.module.scss";

interface SectionProps {
    children: any;
}

const Section = (props: SectionProps) => {
    return (
        <section className={styles.section}>
            {props.children}
        </section>
    );
}

export default Section;