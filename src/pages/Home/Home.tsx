export default function Home() {
  const users: string[] = ["elkatry", "eLkatrysss"];
  for (let a = 0; a < users.length; a++) {
    console.log(users[a]);
  }
  function Print<x>(names: x): x {
    return names;
  }
  console.log(Print<string>("Elkatry"));

  return (
    <>
      <div>Home</div>
    </>
  );
}
