import { Card } from "./Card";
import styles from '../styles/components/LandingFeatures.module.css'
const FUNCIONALIDADES = [
    {
        título: "Gerencie suas tarefas",
        descricao: "Crie, Edite e Conclua suas Tarefas com Poucos Cliques"
    },
    {
       título: "Prioridades e Prazo",
       descricao: "Organize suas tarefas por critérios e datas"   
    },
    {
        título: "Busque por filtros",
       descricao: "Acompanhe de perto a evolução de suas tarefas" 
    },
    {
        título: "Analytics de produtividade",
       descricao: "Acompanhe quantas tarefas você conclui, sua Taxa de Conclusão " 
    }
]


function LandingFeatures () {
    return (
        <section id="funcionalidades" className= {styles.LandingSection}>
         <h2 className={styles.Title2}>
            Tudo que você precisa para manter o seu ritmo organizado
         </h2>
        <div className={styles.LandingGrade}>
            {FUNCIONALIDADES.map(({título, descricao}) => {
                return(
            <Card key={título} className={styles.item}>
                <h2 className= {styles.itemTitle}>{título}</h2>
                <p className={styles.itemDescription}>{descricao}</p>
            </Card>

        )
        })}
   
        </div>

        </section>
        
    )} export {LandingFeatures}