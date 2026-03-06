import { Link } from "react-router-dom";
import styles from "./header.module.css";

const Header = () => {
  return (
    <header className={styles.header}>
      <div>
        <div className={styles.site_logo}>
          {/*중괄호 안에서는 객체의 속성(자바스크립트)으로 인식하기 때문에 -를 사용할 수 없음*/}
          <Link to="/">TODO APP</Link>
        </div>
        <nav className={styles.nav}>
          <Link to="/regist">할일등록</Link>
          <Link to="#">메뉴2</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
