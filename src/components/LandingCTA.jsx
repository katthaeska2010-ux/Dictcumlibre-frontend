import { Link} from "react-router-dom";
import styles from '../styles/components/LandingCTA.module.css'
import buttonStyles from '../styles/components/Button.module.css'
function LandingCTA () {
    return (
        <section className={styles.wrapper}>
         <h2 className={styles.title}>Pronto para organizar sua rotina?</h2>
         <Link to="/Register" 
         className={ `${buttonStyles.button} ${buttonStyles.primary} ${buttonStyles.lg}`}
         >
            Comece Agora! - É grátis</Link>
        </section>
    )
}export{LandingCTA}

/**Criar o arquivo LandingCta.module.css dentro da pasta
 * styles/components/nome do arquivo
 * construir  e estilizar o component CTA da página 
 * alinhar titulo e botão no centro da pag. ,aplicar o mesmo estilo da letra
 * de titular já aplicado para o botão e seguir o mesmo exemplo dos botões ja feitos
 */