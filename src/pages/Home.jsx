import Cover from '../components/Cover';
import Turn from '../components/Turn';
import Templates from '../components/Templates';
import { Services, Pricing, Projects, Process, Chat } from '../components/Chapters';
import { chapters } from '../data/book';

const BODY = { services: Services, pricing: Pricing, projects: Projects, process: Process, faq: Chat, templates: Templates };

// The book: a cover, then six chapters, each opened by a page turn.
export default function Home() {
  return (
    <>
      <Cover />
      {chapters.map((c, i) => {
        const Body = BODY[c.id];
        return (
          <div key={c.id}>
            <Turn id={c.id} n={i + 1} from={i === 0 ? 'ink' : chapters[i - 1].world} to={c.world} />
            <Body />
          </div>
        );
      })}
    </>
  );
}
