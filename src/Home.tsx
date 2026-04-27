import { useState } from "react"

export default function Home() {
  const title = "My wonderful counter"
  //Afin de pouvoir modifier le compteur coté client
  //Première valeur = 'getter' la valeure actuelle que je peux afficher
  // Deuxième valeur = le setter, la valeure que je vais modifier
  const [count, setCount] = useState(0)

  function incrementClick() {
    console.log("incrmeent")
    setCount((prevCount) => prevCount + 1)
  }

  const allStudents = [
    "Virginie",
    "Thomas",
    "Ludovic",
    "Angelo",
    "Justine",
    "Jordan",
    "Steve",
    "Thibault",
  ]
  const selectedStudent = Math.floor(Math.random() * allStudents.length)

  console.log(count)
  return (
    <main>
      <h1>{title}</h1>
      <p>
        actual count : <span>{count}</span>
      </p>
      <button onClick={incrementClick} type="button">
        +
      </button>
      <button
        onClick={() => setCount((prevCount) => prevCount - 1)}
        type="button"
      >
        -
      </button>
      {allStudents.length > 0 ? (
        <section>
          <h2>selected student : {allStudents[selectedStudent]}</h2>
          <ul>
            <li>student name : </li>
            {allStudents.map((student) => (
              <li id={student} key={student}>
                {student}
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <p>No students here</p>
      )}
    </main>
  )
}
