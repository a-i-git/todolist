import {Button} from "@heroui/react";

export function Buttonclick({description}){
  return <Button onPress={() => console.log("Button pressed")}>{description}</Button>;
}