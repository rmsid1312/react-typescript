import { useRef } from "react";
import Button from "./components/Button";
import Container from "./components/Container";
import Input from "./components/Input";

export default function App() {
  const { ref } = useRef(null);
  return (
    <div>
      {/* <Input id="name" label="Your name" type="text" /> */}
      {/* <Input id="age" label="Your age" type="number" /> */}
      {/* <p>
        <Button el="button">A Button</Button>

        <Button el="anchor" href="https://google.com">
          A Link
        </Button>
      </p> */}
      {/* <Container as={Input}>Write</Container> */}
      <Input id="name" label="Your name" ref={ref} />
    </div>
  );
}
