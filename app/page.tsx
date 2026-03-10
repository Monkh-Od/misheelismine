import PoemClient from "./data/PoemClient"; 
import { specialPerson } from "./data/poems";

export const metadata = {
  title: `${specialPerson.name}-д зориулсан захиа`,
  description: `Зөвхөн ${specialPerson.name}-д зориулж бичсэн нандин захиа`,
};

export default function Home() {
  return (
    <main>
      <PoemClient 
        name={specialPerson.name} 
        poem={specialPerson.poem} 
        secretMessage={specialPerson.secretMessage} 
      />
    </main>
  );
}
