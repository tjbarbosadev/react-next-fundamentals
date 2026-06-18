import Form from "@/components/Form";
import Page from "@/components/Page";
import { IconBrandReact, IconMinus, IconPlus } from "@tabler/icons-react";
import { useState } from "react";

export default function Fundamentals() {
  const [counter, setCounter] = useState(0);
  const [delta, setDelta] = useState(1);

  function increment() {
    setCounter((prev) => prev + delta);
  }

  function decrement() {
    setCounter((prev) => prev - delta);
  }

  function incrementDelta() {
    setDelta((prev) => prev + 1);
  }

  function decrementDelta() {
    setDelta((prev) => Math.max(1, prev - 1));
  }

  return (
    <Page title="My App" subtitle="Learn React fundamentals">
      <div className="flex flex-1 flex-col items-center justify-center text-zinc-400">
        <IconBrandReact size={200} stroke={1} />
        <span className="text-2xl font-bold">React Fundamentals</span>
        <span className="text-sm">Learn the basics of React development</span>

        <div className="flex flex-col">
          <Form />
        </div>

        <div className="mt-6 flex flex-col items-center justify-around">
          <span className="text-lg font-bold">{counter}</span>
          <div className="flex">
            <IconPlus
              size={20}
              stroke={4}
              className="mx-2 cursor-pointer text-zinc-400"
              onClick={increment}
            />
            <IconMinus
              size={20}
              stroke={4}
              className="mx-2 cursor-pointer text-zinc-400"
              onClick={decrement}
            />
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-around">
          <span className="text-lg font-bold">{delta}</span>
          <div className="flex">
            <IconPlus
              size={20}
              stroke={4}
              className="mx-2 cursor-pointer text-zinc-400"
              onClick={incrementDelta}
            />
            <IconMinus
              size={20}
              stroke={4}
              className="mx-2 cursor-pointer text-zinc-400"
              onClick={decrementDelta}
            />
          </div>
        </div>
      </div>
    </Page>
  );
}
