import {BarChart3,CheckSquare, Component, Lock, Route, Zap } from 'lucide-react';
import {Card} from '../components/Card'
import styles from '../styles/pages/About.module.css'

import { LandingFooter } from '../components/LandingFooter';




const CONCEPTS = [
    {
    icon: Component,
    title: 'componentização' ,
    description: 'Design system próprio - Button, Input, Card, Modal e outros,reutilizados em todo o app.',
    },
     {
    icon: Zap,
    title: 'Hooks' ,
    description: 'useState, useEffect e hooks customizados (useTasks, useAuth, useAsync). ',
     },
     {
    icon: Route,
    title: 'Roteamento' , 
    description: 'React Router - rotas protegidas para quem precisa estar logado.',
     },
     {
    icon:Lock,
    title: 'Autenticação',
    description: 'Sessão via Content API - hoje mockada, pronta pra virar uma API de verdade.',
    },
    {
    icon:CheckSquare,
    title: 'Tarefas',
    description: 'Prioridades, prazo, busca e filtros - organizar o que importa, não só listar.',
    },
    {
    icon: BarChart3,
    title: 'Analytics',
    description: 'Taxa de conclusão e evolução ao logo do tempo, num painel de produtividade simples.',
    },

]


function About() {
    return(
        <div className={styles.wrapper}>
            <div className={styles.header}>
                <h1 className={styles.title}>Sobre esta aplicação</h1>
                <p className={styles.subtitle}>Conheça mais sobre seu tempo</p>
            </div>
            <Card className={styles.card}>
             <p className={styles.description}>Esta e uma aplicacão de lista de tarefas (ToDo List) desenvolvida com React e Vite -
             cadastro e login, tarefas com prioridade e prazo, um painel de resumo e um analytics de
             produtividade. Foi criada com o objetivo de praticar conceitos fundamentais do React:
            </p>

          <div className={styles.grade}>
                {CONCEPTS.map(({icon, title, description}) => {
                    const Icon = icon
                    return(
                        <div key={title} className={styles.item}>
                            <span className={styles.iconWrapper} aria-hidden="true">
                                <Icon size={20} />
                            </span>
                            <h3 className={styles.itemTitle}>{title}</h3>
                            <p className={styles.itemDescription}>{description}</p>
                        </div>
                    )
                })}
            </div>
 
            <div className={styles.credits}>
                <p className={styles.creditsLine}>
                    Desenvolvido por <strong className={styles.credits}> Kathariny Thaeska </strong>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            


                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          
                </p>
            </div>
        </Card>
        <LandingFooter/>
        </div>)}export {About}
            
       