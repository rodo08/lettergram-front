import { rest } from "msw";
import { UserRegisterData } from "../../types/types";

const url = process.env.REACT_APP_API_URL;

const handlers = [
  rest.post(`${url}/users/signup`, async (req, res, ctx) => {
    const user = await req.json<UserRegisterData>();

    if (user.username === "") {
      return res(ctx.status(500), ctx.json({ error: "user already exists" }));
    }

    return res(ctx.status(201), ctx.json({}));
  }),

  rest.get(`${url}/letters/list`, (req, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json([
        {
          id: "",
          title: "",
          description: "",
          image: "",
          location: "",
        },
      ])
    );
  }),
];

export default handlers;
