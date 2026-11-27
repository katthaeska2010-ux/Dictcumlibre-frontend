import { Button } from "./Button";
import styles from '../styles/components/EmptyState.module.css'

function EmptyState ({ icon, title, description, actionLabel, onAction, titleAs = 'h2'}) {
    const Icon = icon
    const Título = titleAs
    return (
        <div className={styles.wrapper}>
            <span className={styles.iconWrapper} aria-hidden="true">
             <Icon size={28}/>
            </span>
            <Título className={styles.title}>{title}</Título>
            {description ? <p className={styles.description}>{description}</p> : null}
            {actionLabel && onAction ?(
                <Button type="button" variant="secondary" size="sm" onClick={onAction} className={styles.acao}>
                    {actionLabel}
                </Button>
            ) : null }
          </div> 
    )
} 
export { EmptyState }
