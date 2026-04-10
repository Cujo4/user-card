import styles from './User-card.module.css'

function UserCard (props){

    const userMan = 'blue';
    const userWomen = 'pink';
    
    const {firstName, lastName, nickName, age, tweets, following, followers, gender} = props.user;
    
    const userColor = gender==='man' ? userMan : gender==='women' ? userWomen : 'black';
    
    return (
        <div className={styles.card}>
            
            <div className={styles.header}>
                    <div style={{color: userColor}} className={styles.userName}>
                        <p>{firstName}</p>
                        <p>{lastName}</p> 
                    </div>
                    <p className={styles.age}>{age} years</p>
                    <p className={styles.nick}>{nickName}</p>
                
            </div>
            <button className={styles.btn}>+</button>
            <div className={styles.bottom}>
                <div className={styles.stats}>
                    <p className={styles.status}>Tweets</p>
                    <p>{tweets}</p>
                </div>
               <div className={styles.stats}>
                    <p className={styles.status}>Following</p>
                    <p>{following}</p>
                </div>
                <div className={styles.stats}>
                    <p className={styles.status}>Followers</p>
                    <p>{followers}</p>
                </div>
            </div>
        </div>
    );
};

export default UserCard;