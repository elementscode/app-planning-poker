import { Request, Response, db } from "@elements/app";
import { Room } from "#app/shared/services/poker";
import html from "./template";

export default function join(room: Room) {
  let people = db.query<{ name: string }>`
    select name from participants where roomId = ${room.id} order by createdAt
  `.all().map((p) => p.name);

  return new html({ room: { code: room.code, name: room.name }, people });
}
