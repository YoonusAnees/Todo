
export default function Test() {
  const people = [
  'Creola Katherine Johnson: mathematician',
  'Mario José Molina-Pasquel Henríquez: chemist',
  'Mohammad Abdus Salam: physicist',
  'Percy Lavon Julian: chemist',
  'Subrahmanyan Chandrasekhar: astrophysicist',
  'dasdasdas'
];
  return (
    <div>
        <h1>Test Page</h1>
        {people.map((person, index) => (
          <p key={index}>{person}</p>
        ))}
    </div>
  )
}
