import styles from "./TodoDetail.module.css";

const TodoDetail = ({ todo }) => {
  return (
    <div className={styles.detail_wrap}>
      <div className={styles.number}>NO.{todo.todoNo}</div>
    </div>
  );
};

export default TodoDetail;
