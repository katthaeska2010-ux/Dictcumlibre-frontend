import { Modal } from './Modal'
import styles from '../styles/components/Modal.module.css'
function TermosDeUsoModal({ open, onClose }) {
return (
    <Modal open={open} onClose={onClose} title="Termos de Uso">
<div className={styles.conteudo}>
<section>
<h4 className={styles.secao}>
1. O que é o ToDo List
</h4>
<p>
    O ToDo List é uma aplicação de organização de tarefas,criada como projeto de estudo
    do curso Desenvolvedor Full Stack (SENAC). Ao criar uma conta, você concorda
    com esses termos.
</p>
</section>

<section>
<h4 className={styles.secao}>2.Dados que pedimos </h4>
<ul className={styles.lista}>
<li>Dados de Cadastro: nome, e-mail e senha. </li>
<li>Dados de uso: as tarefas que você criar(título, prioridade, prazo e status).</li>
</ul>
</section>

<section>
<h4 className={styles.secao}> 3. Para que usamos </h4>
<p>Só você acessar sua própria conta e ver suas própias tarefas - nada além disso </p>
</section>

<section>
<h4 className={styles.secao }>4. Onde tudo fica guardado</h4>
<p>
   Este é um projeto didático - não existe servidor  real por trás dele. Sua conta e suas
   tarefas ficam salvas só no armazenamento local do seu navegador, nunca são enviadas para
   lugar nenhum
</p>
</section>

<section>
<h4 className={styles.secao}>5. Apagar seus dados</h4>
<p>
   Você pode excluir suas tarefas e quarquer momento pelo próprio app, ou apagar tudo de uma  
vez limpando os dados do site nas configurações do navegador.
</p>
</section>

<p className={styles.aviso}>
Projeto didático (SENAC- Desenvolvedor Full Stack). Nenhum dado é enviado a servidores
reais;tudo é simulado e armazenado só no navegador.
</p>
</div>
</Modal>)} export {TermosDeUsoModal}