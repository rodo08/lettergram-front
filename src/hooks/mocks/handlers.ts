import { rest } from "msw";
import mockList from "./mockList";

const url = process.env.REACT_APP_API_URL;

const handlers = [
  rest.post(`${url}/users/signup`, async (req, res, ctx) => {
    return res.once(ctx.status(201), ctx.json({}));
  }),

  rest.post(`${url}/users/signup`, async (req, res, ctx) => {
    return res.once(ctx.status(500), ctx.json({}));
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
