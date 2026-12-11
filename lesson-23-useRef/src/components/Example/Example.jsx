import { useState } from "react";

import styles from "./Example.module.css";

// console.log(0 && 5);
// if(Boolean(0) === false) {
//     return 0
// }
// console.log("Name" && 5 && 0);
// console.log(0 || "" || "");

export function Example() {
  const [isOpen, setIsOpen] = useState(false);

  const toogleModal = ()=> {
    setIsOpen(prevState => !prevState);
  }

  return (
    <div>
      {isOpen && (
        <div class={styles.modal}>
          <span class={styles.close} onClick={toogleModal}>Close</span>
        </div>
      )}
      <button type="button" onClick={toogleModal}>Toogle modal</button>
    </div>
  );
}
