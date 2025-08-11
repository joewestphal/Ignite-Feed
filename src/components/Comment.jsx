import { Trash } from '@phosphor-icons/react/dist/ssr'
import styles from './Comment.module.css'
import { ThumbsUp } from '@phosphor-icons/react'
import { Avatar } from './Avatar'
import { useState } from 'react'

export function Comment({content, onDeleteComment }) {
    const [likeCount, SetLikeCount] = useState(0);
    function handleDeleteComment(){
        onDeleteComment(content);
    }

    function handleLikeComment(){
        SetLikeCount(likeCount + 1);
    }

    return(
        <div className={styles.comment}>
            <Avatar hasBorder={false} src="https://avatars.githubusercontent.com/u/131076276?v=4"/>

            <div className={styles.commentBox}>
                <div className={styles.commentContent}>
                    <header>
                        <div className={styles.authorAndTime}>
                            <strong>Jhonatan Westphal</strong>
                            <time title='09 de outubro ás 21:18' dateTime='2023-10-11 21:17:30'>Cerca de 1hr atrás</time>
                        </div>

                        <button onClick={handleDeleteComment} title='Deletar comentário'>
                            <Trash size={24}/>
                        </button>
                    </header>

                    <p>{content}</p>
                </div>

                <footer>
                   <button onClick={handleLikeComment}>
                        <ThumbsUp/>
                        Aplaudir <span> {likeCount}</span>                    
                    </button>
                </footer>
            </div>
        </div>
    )
}